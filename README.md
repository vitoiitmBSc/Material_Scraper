# Material Properties Scraper

A full-stack web application for scraping material properties from engineering databases like MatWeb.com. Enter material requirements (e.g., "pipe material for subsea application") and get detailed material properties including Young's modulus, tensile strength, density, and more.

## Features

- **Intuitive Frontend**: Clean React interface with Tailwind CSS styling
- **Powerful Scraper**: Scrapes MatWeb.com for comprehensive material data
- **Material Properties**: Extracts mechanical and physical properties
  - Young's Modulus
  - Tensile Strength
  - Density
  - Thermal Conductivity
  - Melting Point
  - And many more...
- **Fast API**: RESTful API built with FastAPI for high performance
- **Real-time Search**: Get results instantly as you search

## Technology Stack

### Backend
- **FastAPI**: Modern Python web framework
- **BeautifulSoup4**: HTML parsing and web scraping
- **aiohttp**: Async HTTP client for fast concurrent requests
- **Pydantic**: Data validation and settings management

### Frontend
- **React 18**: Modern UI library
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API requests

## Project Structure

```
Material_Scraper/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── requirements.txt        # Python dependencies
│   ├── scrapers/
│   │   ├── __init__.py
│   │   └── matweb_scraper.py  # MatWeb scraping logic
│   └── .env.example           # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Header.jsx
│   │   │   ├── SearchForm.jsx
│   │   │   ├── ResultsDisplay.jsx
│   │   │   └── MaterialCard.jsx
│   │   ├── App.jsx           # Main App component
│   │   ├── main.jsx          # React entry point
│   │   └── index.css         # Global styles
│   ├── package.json          # Node dependencies
│   ├── vite.config.js        # Vite configuration
│   └── tailwind.config.js    # Tailwind configuration
├── start-backend.sh          # Backend startup script
├── start-frontend.sh         # Frontend startup script
├── start-all.sh              # Start both servers
└── README.md
```

## Installation

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Material_Scraper
   ```

2. **Make scripts executable**
   ```bash
   chmod +x start-backend.sh start-frontend.sh start-all.sh
   ```

3. **Start the application**
   ```bash
   ./start-all.sh
   ```

   The application will be available at:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000

### Manual Setup

#### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. (Optional) Configure environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

5. Start the backend server:
   ```bash
   python main.py
   ```

   The API will be running at http://localhost:8000

#### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will be running at http://localhost:5173

## Usage

1. Open your browser and navigate to http://localhost:5173
2. Enter your material requirements in the search box
   - Example: "pipe material for subsea application"
   - Example: "aluminum alloy"
   - Example: "stainless steel 316"
3. Select the maximum number of results you want
4. Click "Search Materials"
5. View the results with detailed material properties
6. Click on "View Full Details" to see the complete datasheet on MatWeb

## API Documentation

Once the backend is running, visit http://localhost:8000/docs for interactive API documentation (Swagger UI).

### Endpoints

#### `POST /search`
Search for materials based on a query string.

**Request Body:**
```json
{
  "query": "steel subsea pipe",
  "max_results": 10
}
```

**Response:**
```json
{
  "query": "steel subsea pipe",
  "total_found": 5,
  "results": [
    {
      "name": "Material Name",
      "category": "Ferrous Metal",
      "source": "MatWeb",
      "url": "https://www.matweb.com/...",
      "properties": [
        {
          "name": "Young's Modulus",
          "value": "200",
          "unit": "GPa"
        }
      ]
    }
  ]
}
```

#### `GET /health`
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "service": "Material Scraper API"
}
```

## Development

### Backend Development

- The backend uses FastAPI with auto-reload enabled
- Modify files in `backend/` and the server will automatically restart
- Add new scrapers in `backend/scrapers/`

### Frontend Development

- The frontend uses Vite with hot module replacement
- Modify files in `frontend/src/` and changes will appear instantly
- Add new components in `frontend/src/components/`

### Adding New Material Databases

To add support for additional material databases:

1. Create a new scraper class in `backend/scrapers/`
2. Implement the `search()` and `_fetch_material_details()` methods
3. Import and use the scraper in `backend/main.py`

Example:
```python
# backend/scrapers/new_database_scraper.py
class NewDatabaseScraper:
    async def search(self, query: str, max_results: int = 10):
        # Implement search logic
        pass
```

## Troubleshooting

### Backend Issues

- **Port already in use**: Change the port in `backend/main.py`
- **Module not found**: Ensure you've activated the virtual environment and installed dependencies
- **Scraping errors**: Some websites may block scrapers; consider adding delays or using proxies

### Frontend Issues

- **Port already in use**: Change the port in `frontend/vite.config.js`
- **API connection refused**: Ensure the backend is running on http://localhost:8000
- **CORS errors**: Check CORS settings in `backend/main.py`

## Future Enhancements

- [ ] Add more material databases (ASM International, Granta Design, etc.)
- [ ] Export results to CSV/PDF
- [ ] Save search history
- [ ] Advanced filtering and sorting
- [ ] Material comparison feature
- [ ] User authentication and saved searches
- [ ] Database caching for faster repeated searches

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Disclaimer

This tool is for educational and research purposes. Please respect the terms of service of the websites being scraped and ensure you have the right to access and use the data.
