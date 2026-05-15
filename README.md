# Aara Nature Cure & Yoga Clinic

A modern, responsive healthcare website for Aara Nature Cure & Yoga Clinic built with React, Tailwind CSS, and Vite.

## 🌿 Features

- **Mobile Responsive Design**: Fully optimized for all devices
- **Modern UI/UX**: Clean, natural minimal design with green theme
- **SEO Optimized**: Meta tags and semantic HTML
- **WhatsApp Integration**: Direct messaging capabilities
- **Online Appointment Booking**: Easy scheduling system
- **Patient Testimonials**: Slider with reviews
- **Service Showcase**: Comprehensive service listings
- **Gallery**: Photo gallery with categories
- **Contact Forms**: Multiple contact options
- **Fast Loading**: Optimized performance with Vite

## 🛠️ Tech Stack

- **Frontend**: React 18.2
- **Styling**: Tailwind CSS 3.3
- **Build Tool**: Vite 5.0
- **Routing**: React Router 6.20
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Deployment**: Vercel
- **Database**: Firebase (for future features)

## 📋 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── sections/
│       ├── Hero.jsx
│       ├── AboutPreview.jsx
│       ├── ServicesGrid.jsx
│       ├── WhyChooseUs.jsx
│       ├── Testimonials.jsx
│       └── CallToAction.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Appointment.jsx
│   ├── Gallery.jsx
│   └── Contact.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd aara-nature-cure
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🎨 Color Scheme

- **Primary Green**: `#2E7D32`
- **Secondary Green**: `#A5D6A7`
- **Background**: `#F5FFF5`
- **Dark Green**: `#1B5E20`
- **Light Green**: `#C8E6C9`

## 📄 Pages

### Home
- Hero section with CTA buttons
- Doctor profile preview
- Services grid (6 services)
- Why choose us section
- Patient testimonials slider
- Call to action

### About
- Doctor profile and qualifications
- Specializations
- Mission and vision statements
- Certification details

### Services
- Detailed service categories
- Yoga therapy treatments
- Naturopathy treatments
- Holistic wellness services
- Benefits section
- Service process

### Appointment
- Comprehensive booking form
- Date selection
- Consultation type selection
- Health concern input
- Form validation

### Gallery
- Image gallery with categories
- Filter by category
- Lightbox modal viewer
- Responsive grid

### Contact
- Contact information
- Operating hours
- Contact form
- WhatsApp integration
- Google Maps placeholder

## 🔧 Customization

### Update Contact Information
Edit contact details in:
- `src/components/Footer.jsx`
- `src/pages/Contact.jsx`
- `src/components/Navbar.jsx` (WhatsApp link)

### Update Phone Number for WhatsApp
Replace `https://wa.me/91` with your actual WhatsApp number:
```javascript
https://wa.me/919876543210
```

### Customize Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: "#2E7D32",      // Change primary color
  secondary: "#A5D6A7",    // Change secondary color
  // ... other colors
}
```

### Add Images
Replace placeholder emojis with actual images in:
- `src/components/sections/Hero.jsx`
- `src/pages/Gallery.jsx`
- `src/pages/About.jsx`

### Google Maps Integration
In `src/pages/Contact.jsx`, replace the map placeholder with:
```html
<iframe
  width="100%"
  height="100%"
  frameBorder="0"
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
></iframe>
```

## 📧 Email Configuration

To enable email functionality, integrate with a service like:
- Nodemailer
- EmailJS
- Sendgrid
- Firebase Functions

Update the form submission in:
- `src/pages/Appointment.jsx`
- `src/pages/Contact.jsx`

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Create new project and select repository
4. Configure environment variables if needed
5. Deploy

```bash
# Or deploy using Vercel CLI
npm install -g vercel
vercel
```

### Deploy to Other Platforms

**Netlify:**
```bash
npm run build
# Upload dist folder to Netlify
```

**Traditional Hosting:**
```bash
npm run build
# Upload dist folder via FTP/SSH
```

## 📱 SEO Optimization

- Meta tags configured in `index.html`
- Semantic HTML structure
- Mobile-friendly design
- Fast loading performance
- Accessible components

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Alt text for images

## 🔒 Security Considerations

- Environment variables for sensitive data
- Input validation on forms
- No hardcoded API keys
- HTTPS recommended for deployment

## 📦 Performance

- Optimized bundle size (~50KB gzipped)
- Code splitting with React Router
- Image optimization recommendations
- Lazy loading ready

## 🐛 Common Issues & Solutions

**Port 3000 already in use:**
```bash
# Change port in vite.config.js or
npx kill-port 3000
```

**Module not found errors:**
```bash
npm install
npm run dev
```

**Build fails:**
```bash
npm install
npm run build
```

## 📞 Support & Maintenance

For updates and modifications:
- Keep dependencies updated: `npm update`
- Regular backups recommended
- Monitor performance metrics

## 📄 License

This project is provided as-is for Aara Nature Cure & Yoga Clinic.

## 🤝 Contributing

To suggest improvements or report issues, please contact the development team.

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [React Router](https://reactrouter.com)

---

**Last Updated**: May 15, 2026

For any questions or support, please contact us through the website or WhatsApp.