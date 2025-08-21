#!/bin/bash

# Deploy script for Imposter Game
echo "🚀 Deploying Imposter Game..."

# Build the Docker image
echo "📦 Building Docker image..."
docker build -t imposter-game .

# Stop and remove existing container if it exists
echo "🛑 Stopping existing container..."
docker stop imposter-game 2>/dev/null || true
docker rm imposter-game 2>/dev/null || true

# Run the new container
echo "▶️  Starting new container..."
docker run -d \
  --name imposter-game \
  -p 3000:3000 \
  --restart unless-stopped \
  imposter-game

echo "✅ Deployment complete!"
echo "🌐 App is running at: http://your-server-ip:3000"
echo ""
echo "📋 Useful commands:"
echo "  View logs: docker logs imposter-game"
echo "  Stop app: docker stop imposter-game"
echo "  Restart app: docker restart imposter-game"
echo "  Remove app: docker rm -f imposter-game" 