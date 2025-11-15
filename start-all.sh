#!/bin/bash
# Start both backend and frontend servers

echo "Starting Material Scraper Application..."
echo "========================================"

# Start backend in background
echo "Starting backend server..."
./start-backend.sh &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 3

# Start frontend in background
echo "Starting frontend server..."
./start-frontend.sh &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "Application started successfully!"
echo "Backend API: http://localhost:8000"
echo "Frontend UI: http://localhost:5173"
echo "========================================"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
