#!/bin/bash
# Quick start script for Paper Review System

echo "🚀 Starting SCHOLARA — Paper Review System"
echo ""

# Check API key
if [ -z "$ANTHROPIC_API_KEY" ]; then
  echo "❌ ERROR: ANTHROPIC_API_KEY is not set"
  echo "Run: export ANTHROPIC_API_KEY=sk-ant-your-key-here"
  exit 1
fi

echo "✅ API key found"

# Start backend in background
echo "📡 Starting backend on port 8000..."
cd backend
pip install -r requirements.txt -q
python main.py &
BACKEND_PID=$!
cd ..

# Wait for backend
sleep 3
echo "✅ Backend running (PID: $BACKEND_PID)"

# Start frontend
echo "🎨 Starting frontend on port 3000..."
cd frontend
npm install --silent
npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo "✅ Both services running!"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop both services"

# Wait and cleanup on exit
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; echo 'Stopped.'" EXIT
wait
