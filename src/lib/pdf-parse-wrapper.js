// Wrapper for pdf-parse - use createRequire at runtime to avoid webpack bundling
let pdfParseCache = null;
let createRequireFn = null;

export async function parsePdf(buffer) {
    try {
        // Lazy load createRequire and pdf-parse only at runtime
        if (!createRequireFn) {
            const { createRequire } = await import('module');
            createRequireFn = createRequire;
        }
        
        // Cache the require function to avoid re-requiring on every call
        if (!pdfParseCache) {
            // Use createRequire at runtime to avoid webpack bundling
            const require = createRequireFn(import.meta.url);
            const pdfParseModule = require('pdf-parse');
            
            // pdf-parse v2.4.5 exports an object with PDFParse as the function property
            pdfParseCache = pdfParseModule.PDFParse || pdfParseModule;
            
            // Verify it's a function
            if (typeof pdfParseCache !== 'function') {
                throw new Error(`pdf-parse is not a function. Got type: ${typeof pdfParseCache}`);
            }
        }
        
        return await pdfParseCache(buffer);
    } catch (error) {
        console.error('Error parsing PDF:', error);
        throw error;
    }
}
