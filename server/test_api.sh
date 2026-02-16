#!/bin/bash

# Start the server with MOCK_AI=true
export MOCK_AI=true
node server/server.js &
SERVER_PID=$!

echo "Waiting for server to start..."
sleep 5

echo "Testing /api/analyze with TEXT input..."
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"text": "This is a sample text for analysis."}'

echo ""
echo "Testing /api/analyze with URL input..."
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'

echo ""
echo "Killing server..."
kill $SERVER_PID
