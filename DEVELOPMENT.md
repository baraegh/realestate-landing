# 📚 Development Guide - LuxeRealty Real Estate Landing

Complete guide for developing, customizing, and extending the Premium Real Estate Landing Page.

## Table of Contents
1. [Project Structure](#project-structure)
2. [Setup & Installation](#setup--installation)
3. [Development Workflow](#development-workflow)
4. [Customization Guide](#customization-guide)
5. [Component Architecture](#component-architecture)
6. [Property Management](#property-management)
7. [Styling & Tailwind](#styling--tailwind)
8. [Advanced Features](#advanced-features)
9. [Performance Tuning](#performance-tuning)
10. [Testing & Deployment](#testing--deployment)

## Project Structure

```
realestate-landing/
├── public/
│   ├── favicon.svg           # Real estate icon
│   ├── index.html            # Main HTML
│   ├── manifest.json         # PWA manifest
│   └── robots.txt            # SEO file
├── src/
│   ├── components/
│   │   └── RealEstateLanding.jsx  # Main component
│   ├── images/               # Property & agent photos
│   │   ├── apartment.jpg
│   │   ├── villa.jpg
│   │   ├── penthouse.jpg
│   │   ├── agent.jpg
│   │   └── featured-property.jpg
│   ├── animations.css        # Scroll animations
│   ├── App.css               # Global styles
│   ├── App.js                # App wrapper
│   ├── index.css             # Base styles
│   └── index.js              # React entry point
├── .env.example              # Environment template
├── .gitignore                # Git ignore
├── .npmrc                     # npm config
├── package.json              # Dependencies
├── tailwind.config.js        # Tailwind config
├── postcss.config.js         # PostCSS config
├── DEPLOYMENT.md             # Deployment guide
├── DEVELOPMENT.md            # This file
└── README.md                 # Project documentation
```

## Setup & Installation

### Prerequisites
- Node.js 16+ ([nodejs.org](https://nodejs.org))
- npm 8+ (included with Node.js)
- Code editor (VS Code recommended)

### Initial Setup

```bash
# Clone repository
git clone <your-repo-url>
cd realestate-landing

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local

# Start development
npm start
```

Opens at `http://localhost:3000`

### Verification Checklist

- ✅ App loads without errors
- ✅ Property images display
- ✅ Scroll animations work
- ✅ Contact form is responsive
- ✅ Navigation is smooth

## Development Workflow

### Start Development Server

```bash
npm start
```

Features:
- Hot reload on changes
- Auto-refresh browser
- Error messages in console
- Development tools enabled

### Create Production Build

```bash
npm run build
```

Optimizes:
- JavaScript minification
- CSS compression
- Image optimization
- Asset fingerprinting

### Testing & Quality

```bash
npm test              # Run test suite
npm audit             # Security audit
npm audit fix         # Fix vulnerabilities
```

## Customization Guide

### 1. Update Agency Information

**In `public/index.html`:**
```html
<title>LuxeRealty - Premium Properties</title>
<meta name="description" content="Luxury real estate and property management">
```

**In `src/components/RealEstateLanding.jsx`:**
```javascript
const agencyInfo = {
  name: "Your Agency Name",
  phone: "+1 (555) 123-4567",
  email: "info@youragency.com",
  website: "www.youragency.com",
  address: "123 Premium St, City, State 12345"
};
```

### 2. Update Featured Property

Find featured property section:

```javascript
const featuredProperty = {
  title: "Luxury Penthouse",
  description: "Stunning downtown penthouse with panoramic views",
  price: "$2,500,000",
  beds: 4,
  baths: 3,
  sqft: "3,500",
  image: pentahouseImage,
  highlights: [
    "Floor-to-ceiling windows",
    "Private rooftop terrace",
    "Smart home automation",
    "Concierge service"
  ]
};
```

### 3. Add Property Listings

```javascript
const properties = [
  {
    id: 1,
    title: "Modern Apartment",
    location: "Downtown",
    price: "$850,000",
    beds: 2,
    baths: 2,
    sqft: "1,200",
    image: apartmentImage,
    type: "Apartment",
    featured: true
  },
  {
    id: 2,
    title: "Family Villa",
    location: "Suburbs",
    price: "$1,500,000",
    beds: 4,
    baths: 3,
    sqft: "3,000",
    image: villaImage,
    type: "Villa",
    featured: false
  },
  // Add more properties
];
```

### 4. Update Agent Profile

```javascript
const agent = {
  name: "Rachid Bennani",
  title: "Luxury Real Estate Expert",
  experience: "15+ years",
  specialties: ["Luxury Homes", "Investment Properties", "Commercial"],
  image: agentImage,
  phone: "+1 (555) 123-4567",
  email: "rachid@youragency.com",
  bio: "Award-winning real estate professional specializing in luxury properties...",
  awards: [
    "Top Agent 2023",
    "Million Dollar Club",
    "Customer Choice Award"
  ]
};
```

### 5. Customize Color Scheme

**In `tailwind.config.js`:**

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',    // Blue
      secondary: '#fbbf24',  // Amber
      accent: '#1e40af'      // Dark Blue
    }
  }
}
```

**Property color schemes:**
- Luxury: Gold, Black, White
- Modern: Blue, Gray, White
- Warm: Amber, Brown, Cream
- Elegant: Purple, Gray, Silver

### 6. Update Contact Form

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  
  // Send to backend or email service
  await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(Object.fromEntries(formData))
  });
};
```

### 7. Change Favicon

Replace `public/favicon.svg`:
```html
<link rel="icon" type="image/svg+xml" href="%PUBLIC_URL%/favicon.svg" />
```

## Component Architecture

### Main Component: RealEstateLanding.jsx

```
RealEstateLanding
├── Hero Section
│   ├── Background image
│   ├── Agency info
│   └── Search/CTA
├── Featured Property Section
│   ├── Large property display
│   └── Property details
├── Properties Grid
│   └── Property cards (apartments, villas, etc)
├── Agent Profile Section
│   ├── Agent photo
│   ├── Bio & credentials
│   └── Contact info
├── Contact Form
├── Statistics
└── Footer
```

### Creating Subcomponents

**PropertyCard.jsx:**
```javascript
export default function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
      <img src={property.image} alt={property.title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold">{property.title}</h3>
        <p className="text-gray-600">{property.location}</p>
        <div className="flex justify-between mt-4 text-sm text-gray-700">
          <span>{property.beds} Beds</span>
          <span>{property.baths} Baths</span>
          <span>{property.sqft} sqft</span>
        </div>
        <p className="text-2xl font-bold text-blue-600 mt-4">${property.price}</p>
      </div>
    </div>
  );
}
```

## Property Management

### Add New Property

1. **Add image to `src/images/`:**
   - Filename: `property-name.jpg`
   - Size: 1200x800px minimum
   - File size: < 200KB

2. **Import in component:**
```javascript
import newProperty from './images/new-property.jpg';
```

3. **Add to properties array:**
```javascript
const properties = [
  // ... existing
  {
    id: newId,
    title: "Property Name",
    location: "Location",
    price: "$000,000",
    beds: 3,
    baths: 2,
    sqft: "2,000",
    image: newProperty,
    type: "Villa",
    featured: false
  }
];
```

### Filter by Property Type

```javascript
const filterByType = (type) => {
  return properties.filter(p => p.type === type);
};

// In component:
const apartments = filterByType('Apartment');
const villas = filterByType('Villa');
const penthouses = filterByType('Penthouse');
```

### Price Range Filtering

```javascript
const filterByPrice = (min, max) => {
  return properties.filter(p => {
    const price = parseInt(p.price.replace(/[^0-9]/g, ''));
    return price >= min && price <= max;
  });
};

// Usage:
const luxury = filterByPrice(1000000, Infinity);
const midRange = filterByPrice(500000, 1000000);
const affordable = filterByPrice(0, 500000);
```

## Styling & Tailwind

### Key Utilities for Real Estate

```javascript
// Property Cards
<div className="bg-white rounded-lg shadow-lg hover:shadow-2xl">

// Price Display
<p className="text-3xl font-bold text-blue-600">$2.5M</p>

// Property Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

// Feature List
<ul className="space-y-2 text-gray-700">
  <li className="flex items-center gap-2">
    <span className="text-blue-500">✓</span>
    Feature name
  </li>
</ul>

// Hero Section
<div className="h-screen bg-cover bg-center opacity-90">
```

### Responsive Design

```javascript
<div className="
  w-full              // mobile: full
  md:w-1/2            // tablet: half
  lg:w-1/3            // desktop: third
  grid-cols-1         // mobile grid
  md:grid-cols-2      // tablet grid
  lg:grid-cols-3      // desktop grid
">
  Responsive content
</div>
```

### Gradients for Premium Feel

```javascript
<div className="bg-gradient-to-r from-blue-900 to-blue-600">
  Premium section
</div>

<div className="bg-gradient-to-b from-white to-gray-50">
  Subtle background
</div>
```

## Advanced Features

### Virtual Tour Integration

```javascript
// Using Matterport or similar
<iframe 
  src="https://my.matterport.com/show/?m=YOUR_MODEL_ID"
  width="100%" 
  height="600"
  frameBorder="0"
/>
```

### Property Comparison Tool

```javascript
const [selected, setSelected] = useState([]);

const toggleCompare = (propertyId) => {
  setSelected(prev => 
    prev.includes(propertyId)
      ? prev.filter(id => id !== propertyId)
      : [...prev, propertyId]
  );
};

const comparison = properties.filter(p => selected.includes(p.id));
```

### Advanced Search

```javascript
const [searchFilters, setSearchFilters] = useState({
  priceMin: 0,
  priceMax: Infinity,
  beds: null,
  baths: null,
  location: '',
  propertyType: null
});

const filteredProperties = properties.filter(p => {
  const price = parseInt(p.price.replace(/[^0-9]/g, ''));
  return (
    price >= searchFilters.priceMin &&
    price <= searchFilters.priceMax &&
    (!searchFilters.beds || p.beds === searchFilters.beds) &&
    (!searchFilters.location || p.location.includes(searchFilters.location))
  );
});
```

### Image Gallery Modal

```javascript
import { useState } from 'react';

export default function PropertyGallery({ images }) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div>
      <img src={images[selectedImage]} alt="Selected" />
      <div className="flex gap-2 mt-4">
        {images.map((img, idx) => (
          <img 
            key={idx}
            src={img} 
            alt={`Thumbnail ${idx}`}
            onClick={() => setSelectedImage(idx)}
            className="w-20 h-20 cursor-pointer"
          />
        ))}
      </div>
    </div>
  );
}
```

## Performance Tuning

### Image Optimization

```bash
# Compress images before adding
npm install -D imagemin imagemin-mozjpeg imagemin-pngquant

npx imagemin src/images/* --out-dir=src/images
```

### Lazy Loading Images

```javascript
<img 
  src={image}
  alt="Property"
  loading="lazy"
  srcSet={`${image_small} 640w, ${image} 1280w`}
  sizes="(max-width: 640px) 100vw, 50vw"
/>
```

### Code Splitting

```javascript
const PropertyComparison = React.lazy(() =>
  import('./features/PropertyComparison')
);

<Suspense fallback={<Spinner />}>
  <PropertyComparison />
</Suspense>
```

### Bundle Analysis

```bash
npm install -D webpack-bundle-analyzer
npm run build -- --analyze
```

## Testing & Deployment

### Testing

```bash
npm test
```

**Example tests:**
```javascript
test('displays property price', () => {
  render(<PropertyCard property={mockProperty} />);
  expect(screen.getByText('$850,000')).toBeInTheDocument();
});

test('filters properties by price', () => {
  const filtered = filterByPrice(500000, 1000000);
  expect(filtered.length).toBe(2);
});
```

### Deployment

```bash
# Build for production
npm run build

# Test locally
npm install -g serve
serve -s build

# Deploy to Vercel/Netlify/AWS
# See DEPLOYMENT.md for detailed instructions
```

## Best Practices

### Performance
- Optimize images (< 150KB each)
- Lazy load off-screen images
- Use CDN for static assets
- Monitor Core Web Vitals

### SEO
- Add meta descriptions
- Include alt text for images
- Use semantic HTML
- Create sitemap.xml

### Accessibility
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly
- ARIA labels where needed

### Code Quality
- Use consistent naming
- Keep components reusable
- Document complex logic
- Regular dependency updates

## Troubleshooting

### Properties Not Displaying
- Check image paths are correct
- Verify property object structure
- Check console for errors
- Verify array data format

### Search Not Working
- Check filter logic
- Verify data types match
- Test with console.log
- Check regex patterns

### Images Not Loading
```javascript
// Correct way to import
import propertyImage from './images/property.jpg';
<img src={propertyImage} alt="Property" />
```

### Slow Performance
- Reduce image sizes
- Enable lazy loading
- Use production build
- Analyze bundle size

## Resources

- [React Documentation](https://react.dev)
- [Real Estate Best Practices](https://www.realtor.com)
- [Image Optimization](https://web.dev/image-optimization)
- [Tailwind CSS](https://tailwindcss.com)
- [MDN Web Docs](https://developer.mozilla.org)

---

**Last Updated**: April 2026  
**Status**: Production Ready ✅
