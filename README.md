# 🎮 Imposter Game

A local multiplayer game where players describe words while one player (the imposter) tries to blend in without knowing the word.

## 🚀 Quick Deploy

### Option 1: Using Docker Compose (Recommended)

```bash
# Deploy with docker-compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the app
docker-compose down
```

### Option 2: Using Docker directly

```bash
# Build and run
docker build -t imposter-game .
docker run -d --name imposter-game -p 3000:3000 --restart unless-stopped imposter-game

# Or use the deploy script
chmod +x deploy.sh
./deploy.sh
```

### Option 3: Manual deployment

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start the server
npm start
```

## 🌐 Access the Game

Once deployed, access the game at:

- **Local**: http://localhost:3000
- **Server**: http://your-server-ip:3000

## 🎯 How to Play

1. **Setup Phase**: Add 3+ players (host manages the list)
2. **Game Start**: Click "Start Game" to begin
3. **Word Display**: Each player swipes up to reveal their word/imposter status
4. **Pass Device**: Players take turns viewing their information
5. **End Screen**: After all players have seen their info, the word and imposter are revealed

## 📱 PWA Installation

### Install on Mobile/Desktop

1. **Visit the app** in your browser
2. **Look for install prompt** (appears automatically on supported devices)
3. **Click "Install"** to add to home screen
4. **Launch from home screen** for full screen experience

### Manual Installation

- **iOS Safari**: Tap share button → "Add to Home Screen"
- **Android Chrome**: Tap menu → "Add to Home Screen"
- **Desktop Chrome**: Click install icon in address bar

## 🛠️ Server Management

### View logs

```bash
docker logs imposter-game
```

### Restart the app

```bash
docker restart imposter-game
```

### Update the app

```bash
# Pull latest code, then redeploy
git pull
./deploy.sh
```

### Stop the app

```bash
docker stop imposter-game
```

### Remove the app

```bash
docker rm -f imposter-game
```

## 🔧 Configuration

### Environment Variables

- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (production/development)

### Custom Port

```bash
docker run -d --name imposter-game -p 8080:3000 --restart unless-stopped imposter-game
```

## 📱 Features

- ✅ **German words** - Localized for German speakers
- ✅ **Dark mode** - Toggle between light and dark themes
- ✅ **Swipe to reveal** - Intuitive card-based interface
- ✅ **Game persistence** - State saved in browser
- ✅ **Mobile optimized** - Perfect for device pass-around
- ✅ **Host management** - CRUD operations for players
- ✅ **PWA support** - Install as app, full screen experience
- ✅ **Offline capable** - Works without internet connection

## 🎨 Game Categories

- **Tiere** (Animals): Elefant, Pinguin, Giraffe, etc.
- **Gegenstände** (Objects): Laptop, Regenschirm, Mikrofon, etc.
- **Orte** (Places): Strand, Bibliothek, Restaurant, etc.
- **Essen** (Food): Pizza, Sushi, Schokolade, etc.
- **Aktivitäten** (Activities): Schwimmen, Kochen, Tanzen, etc.

## 🔒 Security Notes

- Game state is stored locally in browser
- No server-side data persistence
- No user accounts or authentication required
- Perfect for offline/local multiplayer

## 🐛 Troubleshooting

### Container won't start

```bash
# Check logs
docker logs imposter-game

# Check if port is in use
netstat -tulpn | grep :3000
```

### Build fails

```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker build --no-cache -t imposter-game .
```

### App not accessible

- Check firewall settings
- Verify port forwarding
- Ensure container is running: `docker ps`
