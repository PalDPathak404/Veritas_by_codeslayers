import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Report from '@/models/Report';
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

// Use createRequire to load pdf-parse at runtime (avoids webpack bundling)
const require = createRequire(import.meta.url);

// Helper function to parse PDF using pdf-parse v2.4.5 (class-based API)
async function parsePdfBuffer(buffer) {
    const pdfParseModule = require('pdf-parse');
    // PDFParse is a class in v2.4.5, need to instantiate it
    const pdfParseInstance = new pdfParseModule.PDFParse({ data: buffer });
    // Call getText() method to extract text
    const result = await pdfParseInstance.getText();
    return result;
}

export async function POST(req) {
    let tempPath = null;
    try {
        const formData = await req.formData();
        const file = formData.get('file');

        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 });
        }

        // Convert file to buffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Save temporarily (optional, but good for debugging/caching)
        const tempDir = path.join(process.cwd(), 'tmp');
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }
        tempPath = path.join(tempDir, `upload_${Date.now()}.pdf`);
        fs.writeFileSync(tempPath, buffer);

        // Parse PDF directly here (instead of using ExpectationEngine)
        const dataBuffer = fs.readFileSync(tempPath);
        const data = await parsePdfBuffer(dataBuffer);
        const text = data.text.replace(/\s+/g, ' ').trim();

        // Import ExpectationEngine only for text extraction
        const { ExpectationEngine } = await import('@/lib/engines/expectation-engine');
        const engine = new ExpectationEngine();
        
        const filename = path.basename(tempPath);
        const productName = filename.replace('.pdf', '').replace(/_/g, ' ');
        const result = engine.extractFromText(text, { product_name: productName, issuer: 'Detected from PDF' });

        if (!result) {
            return NextResponse.json({ error: "Failed to extract data from PDF. Please ensure the PDF contains readable text." }, { status: 500 });
        }

        // Save result to MongoDB (gracefully handle DB errors)
        let report = null;
        try {
            await dbConnect();
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');

            report = await Report.create({
                product_name: result.product_name,
                issuer: result.issuer,
                risk_level: result.risk_category || 'Unknown',
                confidence: result.extraction_confidence || 0,
                key_features: result.key_features || [],
                promised_returns: result.promised_returns,
                extracted_data: result,
                filename: `extraction_${timestamp}.json`
            });
        } catch (dbError) {
            console.error("Database error (continuing without saving):", dbError);
            // Continue without database save - still return the extracted data
        }

        // Map extraction_confidence to promise_confidence for frontend compatibility
        const enrichedResult = {
            ...result,
            promise_confidence: result.extraction_confidence || 0,
            id: report?._id?.toString() || `temp_${Date.now()}`,
            date: report?.upload_date?.toLocaleDateString() || new Date().toLocaleDateString(),
            type: 'Extraction Report'
        };

        // Cleanup temp file
        try {
            if (tempPath && fs.existsSync(tempPath)) {
                fs.unlinkSync(tempPath);
            }
        } catch (e) {
            console.error("Failed to cleanup temp file:", e);
        }

        return NextResponse.json(enrichedResult);

    } catch (error) {
        console.error("PDF Processing Error:", error);
        
        // Cleanup temp file on error
        try {
            if (tempPath && fs.existsSync(tempPath)) {
                fs.unlinkSync(tempPath);
            }
        } catch (e) {
            console.error("Failed to cleanup temp file on error:", e);
        }

        return NextResponse.json({ 
            error: "Failed to process PDF", 
            details: error.message 
        }, { status: 500 });
    }
}
