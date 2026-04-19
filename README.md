# 🏠 LuxeRealty - Premium Real Estate Landing Page

A sophisticated, modern React landing page for LuxeRealty, a premium real estate and property management business. Features luxury property showcases, professional agent profiles, animated property listings, and a consultation booking system.

## 🌟 Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Scroll Animations**: Smooth fade-in, slide, and scale animations triggered on scroll
- **Image Gallery**: High-quality luxury property and agent images
- **Featured Properties**: Showcase premium listings with details
- **Property Listings**: Browse apartments, villas, and penthouses
- **Agent Profile**: Professional real estate agent showcase
- **Contact/Consultation**: User-friendly inquiry form for property showings
- **Production Build**: Optimized build folder ready for deployment
- **Custom Favicon**: Real estate-themed SVG house icon

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm (v8+)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd realestate-landing
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode with hot reload.

### Production Build
```bash
npm run build
```
Creates an optimized production build in the `build/` folder.

### Testing
```bash
npm test
```
Runs the test suite in interactive watch mode.

## 🏗️ Project Structure

```
realestate-landing/
├── public/
│   ├── favicon.svg          # Real estate house icon
│   ├── index.html           # Main HTML file
│   ├── manifest.json        # PWA manifest
│   └── logo192.png          # App icons
├── src/
│   ├── components/
│   │   └── RealEstateLanding.jsx    # Main component
│   ├── images/              # All property & agent images
│   ├── animations.css       # Scroll animation definitions
│   ├── App.css              # Global styles
│   ├── App.js               # App wrapper
│   └── index.js             # Entry point
├── package.json             # Dependencies & scripts
├── tailwind.config.js       # Tailwind configuration
└── postcss.config.js        # PostCSS configuration
```

## 🎨 Customization

### Colors
Edit Tailwind colors in `tailwind.config.js`:
```javascript
theme: {
  colors: {
    blue: { ... }    // Primary color
    amber: { ... }   // Accent color
  }
}
```

### Animations
Modify animation timing and styles in `src/animations.css`.

### Images
Replace images in `src/images/` folder. Make sure to update imports in `RealEstateLanding.jsx`.

### Properties
Edit property listings, prices, and details in `RealEstateLanding.jsx`.

### Agent Information
Update agent profile, biography, and contact information.

## 📚 Technologies Used

- **React** 19.2.5 - UI library
- **Tailwind CSS** 3.4.1 - Utility-first CSS
- **PostCSS** 8.5.10 - CSS processing
- **Lucide React** 1.8.0 - Icon library
- **React Scripts** 5.0.1 - Build tooling

## 🔧 Configuration Files

- `tailwind.config.js` - Tailwind CSS configuration with blue/amber theme
- `postcss.config.js` - PostCSS plugins (autoprefixer, tailwindcss)
- `package.json` - Dependencies and npm scripts

## 📱 Responsive Design

The site is fully responsive and tested on:
- Desktop (1920px and up)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Connect repository to Vercel
3. Vercel will auto-deploy on every push

### Deploy to Netlify
1. Connect GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build/`

### Deploy to AWS S3
```bash
aws s3 sync build/ s3://your-bucket-name/
```

## 📸 Image Assets

- **Total Images**: 5+ high-quality property images
- **Format**: JPG optimized for web
- **Total Size**: ~400KB
- **Sources**: Pexels, Unsplash (free to use)

## ✨ Animation Features

- Fade-in animations on scroll
- Slide animations for property cards
- Scale animations for featured properties
- Staggered listing entrance animations
- Smooth hover transitions
- Image zoom effects on hover
- Count-up animations for property statistics

## 🏘️ Property Categories

1. **Apartments** - Modern urban living spaces
2. **Villas** - Luxury family residences
3. **Penthouses** - Premium high-rise properties

## 🐛 Troubleshooting

**Port 3000 already in use:**
```bash
PORT=3001 npm start
```

**Dependencies issues:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build issues:**
```bash
npm run build -- --reset-cache
```

## 📄 License

This project is proprietary. All rights reserved.

## 🤝 Support

For issues or questions, please contact the development team.

---

**Status**: ✅ Production Ready  
**Last Updated**: April 2026

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
