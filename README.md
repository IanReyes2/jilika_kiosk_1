# 🍟 Jilika Fry Store - Kiosk Ordering System

A modern, touch-friendly ordering system for french fry stores with full network adaptability.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Setup database
npm run db:push
npm run db:seed

# Quick network setup (auto-detects your IP)
npm run deploy:setup

# Start development server for network access
npm run dev:network
```

## 🌐 Network Deployment Guide

This app is designed to work on any WiFi/IP configuration. Choose your deployment scenario:

### Option 1: Auto-Setup (Recommended)

```bash
# Automatically detect and configure for your network
npm run deploy:setup

# Then start the server
npm run dev:network
```

- Access at: `http://YOUR_AUTO_DETECTED_IP:3000`

### Option 2: Manual Network Setup

```bash
# Check your network information
npm run deploy:info

# Start server accessible from network
npm run dev:network
```

- Access at: `http://YOUR_LOCAL_IP:3000`
- Find your IP: `ipconfig` (Windows) or `ifconfig` (Linux/Mac)

### Option 3: Local Development Only

```bash
npm run dev
```

- Access at: `http://localhost:3000`
- Only accessible from the same machine

### Option 1: Local Development (Default)

```bash
npm run dev
```

- Access at: `http://localhost:3000`
- Perfect for development and testing

### Option 2: Local Network Access

```bash
# Allow access from any device on your local network
npm run dev:network
```

- Access at: `http://YOUR_LOCAL_IP:3000`
- Find your IP: `ipconfig` (Windows) or `ifconfig` (Linux/Mac)
- Example: `http://192.168.1.100:3000`

### Option 3: Custom Port

```bash
# Run on a different port
npm run dev:port
# Or specify custom port
npx next dev -p 8080
```

### Option 4: Production Deployment

```bash
# Build for production
npm run build

# Start production server
npm run start:network
```

- Access from any device on the network
- Optimized for performance

## ⚙️ Configuration

### Environment Variables

Copy `.env.example` to `.env.local` and customize:

```env
# Database (local SQLite - works anywhere)
DATABASE_URL="file:./dev.db"

# Application URL (auto-detects network)
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Kiosk Settings
NEXT_PUBLIC_KIOSK_MODE="true"
NEXT_PUBLIC_TOUCH_ENABLED="true"
```

### Finding Your Network IP

#### Windows:

```cmd
ipconfig
```

Look for "IPv4 Address" under your active network adapter.

#### Linux/Mac:

```bash
ifconfig
# or
ip addr show
```

### WiFi Network Setup

1. **Connect to your WiFi network**
2. **Find your computer's IP address** (see above)
3. **Start the server** with network access:
   ```bash
   npm run dev:network
   ```
4. **Access from any device** on the same network:
   - Desktop: `http://YOUR_IP:3000`
   - Mobile: `http://YOUR_IP:3000`
   - Tablet: `http://YOUR_IP:3000`

## 📱 Kiosk Mode Setup

### Browser Kiosk Mode

#### Chrome/Chromium:

```bash
# Windows
start chrome --kiosk --app=http://YOUR_IP:3000

# Linux
chromium-browser --kiosk --app=http://YOUR_IP:3000
```

#### Firefox:

```bash
firefox --kiosk http://YOUR_IP:3000
```

### Full-Screen Mode

- Press `F11` in most browsers
- The app automatically detects kiosk mode and optimizes the UI

## 🛠️ Available Scripts

```bash
# Development
npm run dev              # Local development
npm run dev:host         # Bind to all interfaces
npm run dev:port         # Run on port 8080
npm run dev:network      # Network accessible

# Production
npm run build            # Build for production
npm run start            # Start production server
npm run start:network    # Production with network access

# Database
npm run db:generate      # Generate Prisma client
npm run db:push          # Push schema to database
npm run db:seed          # Seed with sample data

# Utilities
npm run lint             # Run ESLint
npm run type-check       # TypeScript type checking
```

## 🌍 Deployment Scenarios

### Scenario 1: Single Kiosk

- Run on local machine
- Access via local IP
- Perfect for small stores

### Scenario 2: Multiple Kiosks

- Run on central server
- All kiosks connect to same IP
- Centralized order management

### Scenario 3: Cloud Deployment

- Deploy to Vercel, Netlify, or your own server
- Update `NEXT_PUBLIC_APP_URL` in environment
- Access from anywhere

## 🔧 Troubleshooting

### Can't access from other devices?

1. Check firewall settings
2. Ensure server is bound to `0.0.0.0` (use `npm run dev:network`)
3. Verify devices are on same network
4. Try disabling antivirus temporarily

### Database issues?

```bash
# Reset database
npm run db:push
npm run db:seed
```

### Port already in use?

```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev:port
```

## 📊 Features

- ✅ Touch-friendly interface
- ✅ Real-time order management
- ✅ Kitchen display system
- ✅ Admin panel with reports
- ✅ Inventory tracking
- ✅ Multi-language support (English/French)
- ✅ Network adaptable
- ✅ SQLite database (no external dependencies)

## 🏗️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **UI**: shadcn/ui components, Radix UI
- **Database**: SQLite with Prisma ORM
- **Styling**: Tailwind CSS with custom kiosk optimizations

## 📝 License

This project is private and proprietary.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
