# Veritas - AI-Powered Analysis & Reporting Platform

A comprehensive Next.js application with integrated Python backend for advanced data analysis, AI insights, and automated reporting.

## Project Overview

Veritas is a full-stack application designed to process, analyze, and generate intelligent reports from various data sources. It combines a modern Next.js frontend with a Python-based backend featuring:

- **AI-Powered Analytics**: Integration with Gemini API for intelligent data analysis
- **Face ID Authentication**: Secure user authentication system
- **Interactive Dashboards**: Real-time data visualization and insights
- **PDF Processing**: Document extraction and analysis capabilities
- **Multi-engine Processing**: Reality and Expectation engines for gap analysis
- **Comprehensive Reporting**: Automated report generation and sentiment analysis

## Prerequisites

- Node.js (v16 or higher)
- Python 3.8+
- npm or yarn package manager
- MongoDB (for database operations)

## Installation

### Frontend Setup

```bash
# Navigate to project root
cd daiict

# Install dependencies
npm install
```

### Backend Setup (Python)

```bash
# Navigate to legacy_python directory
cd legacy_python

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt
```

## Running the Application

### Development Mode

```bash
# Start Next.js development server (from project root)
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Backend Services

```bash
# From legacy_python directory
python main_pipeline.py
```

## Project Structure

```
daiict/
├── src/                          # Next.js frontend source
│   ├── app/                      # Next.js app directory
│   ├── components/               # React components
│   ├── lib/                      # Utility functions and DB access
│   ├── models/                   # Data models
│   └── scripts/                  # Setup and verification scripts
├── legacy_python/                # Python backend services
│   ├── backend/                  # Core backend logic
│   │   ├── ai_assistant.py       # AI integration
│   │   ├── auth/                 # Authentication module
│   │   ├── expectation_engine/   # Analysis engine
│   │   ├── gap_analyzer/         # Gap analysis
│   │   └── reality_engine/       # Data processing engine
│   ├── features/                 # Feature extraction and processing
│   ├── main_pipeline.py          # Main data processing pipeline
│   └── requirements.txt          # Python dependencies
├── data/                         # Data storage
│   ├── mock/                     # Mock data for testing
│   └── processed/                # Processed analysis results
└── public/                       # Static assets
```

## Configuration

Create a `.env.local` file in the project root with required environment variables:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
DATABASE_URL=mongodb://localhost:27017/veritas
GEMINI_API_KEY=your_api_key_here
```

## Key Features

- **Authentication**: Secure login with Face ID support
- **Data Processing**: Advanced PDF and document analysis
- **Analytics Dashboard**: Interactive visualization of processed data
- **Report Generation**: Automated creation of analysis reports
- **API Endpoints**: RESTful API for data access and manipulation

## Database

The application uses MongoDB for data storage. Seed initial data:

```bash
npm run seed-data
npm run seed-user
```

## Troubleshooting

### Health Check
```bash
python legacy_python/verify_project_health.py
```

### Database Connection
```bash
node scripts/verify-db-connection.js
```

## Development Notes

- Frontend changes auto-reload in development mode
- Python backend requires manual restart for code changes
- Mock data available in `data/mock/` for testing
- Check `legacy_python/health_check_log.txt` for backend diagnostics

## Build & Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Support & Documentation

- See `legacy_python/JUDGES_README.md` for detailed system documentation
- Check `legacy_python/SHOWCASE_GUIDE.md` for feature showcase
- Review individual component README files for specific modules

## License

This project is proprietary and confidential.
