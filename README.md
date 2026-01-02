# 🏠 16 Meadow Road - Virtual Tour

A stunning, modern 3D virtual tour of 16 Meadow Road, Wetton featuring vibrant gradients, glass morphism effects, and interactive architectural visualization.

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61dafb.svg)
![Three.js](https://img.shields.io/badge/Three.js-0.160.0-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue.svg)

## ✨ Features

### 🎨 Modern Vibrant Design
- **Stunning Gradients**: Purple-to-pink animated gradients throughout
- **Glass Morphism**: Frosted glass effects with backdrop blur
- **Neon Glow Effects**: Glowing text shadows and pulsing borders
- **Energetic Animations**: Floating cards, pulse effects, hover transitions

### 🏗️ 3D Visualization
- **Interactive 3D Model**: Explore the architectural design in real-time
- **Exterior View**: Full architectural massing with auto-rotate
- **360° Interior View**: Navigate inside the entrance hall
- **Guided Tour**: Automated camera tour with multiple viewpoints
- **Performance Optimized**: LOD system for smooth rendering

### 🤖 AI-Powered Design Assistant
- **Interior Design Suggestions**: Gemini 2.5 Flash AI integration
- **Real-time Recommendations**: Get instant design ideas
- **Style Visualization**: See how different styles would look

### 📐 Property Details
- **76.6 m²** New Extension
- **518 m²** Total Erf
- **20°** Roof Pitch
- **100%** Council Approved

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### Build for Production

```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

## 🛠️ Technology Stack

### Frontend
- **React 18.3.1** - UI framework
- **TypeScript 5.8.2** - Type safety
- **Three.js 0.160.0** - 3D rendering
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three-fiber
- **Vite 6.2.0** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework

### Backend
- **Express** - Web server
- **Google Gemini AI** - AI-powered design assistant
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
16-meadow-road---virtual-tour/
├── components/
│   ├── Layout.tsx          # Main layout with header/footer
│   ├── Model3D.tsx         # 3D visualization component
│   └── DesignAssistant.tsx # AI design assistant
├── services/
│   └── geminiService.ts    # AI integration
├── server/
│   └── index.ts            # Express server
├── App.tsx                 # Main app component
├── index.tsx               # Entry point
├── index.css               # Global styles & design system
├── index.html              # HTML template
└── vite.config.ts          # Vite configuration
```

## 🎨 Design System

### Color Palette
```css
--gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--gradient-energetic: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
--gradient-sunset: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
--accent-electric: #00f2fe;
--accent-coral: #ff6b9d;
--accent-lime: #c6ff00;
```

### Key Animations
- `animate-gradient` - Animated gradient backgrounds
- `animate-float` - Floating elements
- `animate-pulse-glow` - Pulsing glow effects
- `hover-lift` - Lift on hover

### Glass Morphism Classes
- `.glass` - Light glass effect
- `.glass-dark` - Dark glass effect with blur

## 🎮 Features Guide

### 3D Navigation
- **Mouse Drag**: Rotate the 3D model
- **Scroll**: Zoom in/out
- **View Toggle**: Switch between Exterior and Interior views
- **Auto-Rotate**: Automatic rotation in exterior view

### Guided Tour
1. Click the **Play** button to start the automated tour
2. Use **Prev/Next** buttons to navigate manually
3. Toggle **Loop** for continuous playback
4. Adjust **Speed** (0.5x - 2x) for tour pacing

### Tour Stops
1. **Hero View** - Dramatic overview
2. **Entrance Hall** - New 36.4 m² addition
3. **Garage** - 25 m² automated garage
4. **Master Suite** - First-floor 9.9 m² extension

## 🔧 Configuration

### Environment Variables
Create a `.env` file based on `.env.example`:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
```

### Vite Configuration
The project uses Vite for fast development and optimized builds. See `vite.config.ts` for configuration.

## 🐛 Troubleshooting

### Issue: Blank screen with gradient only
**Solution**: Ensure React 18.3.1 is installed (not React 19)
```bash
npm install react@18.3.1 react-dom@18.3.1
```

### Issue: 3D model not loading
**Solution**: Check browser console for WebGL errors. Ensure your browser supports WebGL 2.0

### Issue: AI assistant not working
**Solution**: Verify `GEMINI_API_KEY` is set in `.env` file and server is running

## 📝 Development

### Running Development Server
```bash
npm run dev
```
Opens at http://localhost:3000

### Running Backend Server
```bash
npm run dev:server
```
API server runs on http://localhost:3001

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

The optimized files will be in the `dist/` directory.

### Deploy to Vercel/Netlify
1. Connect your repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables

## 📄 License

This project is proprietary software for Premium Cape Town Real Estate.

## 🙏 Credits

- **Architecture**: The Design Workshop
- **3D Visualization**: Three.js & React Three Fiber
- **AI Integration**: Google Gemini 2.5 Flash
- **Design System**: Custom vibrant modern design

## 📞 Contact

For inquiries about 16 Meadow Road, Wetton:
- **Website**: [Premium Cape Town Real Estate](#)
- **Email**: info@premiumcapetown.co.za
- **Phone**: +27 (0)21 XXX XXXX

---

**Made with ❤️ for modern real estate marketing**

*Last Updated: February 2026*
