#!/bin/bash
# Start the frontend development server

cd frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing Node dependencies..."
    npm install
fi

# Start the Vite dev server
echo "Starting frontend development server on http://localhost:5173"
npm run dev
