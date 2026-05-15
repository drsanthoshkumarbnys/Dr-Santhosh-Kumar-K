# Deployment Guide - Aara Nature Cure & Yoga Clinic

## Option 1: Vercel (Recommended) ⭐

Vercel is the optimal choice for deploying Vite React applications. It offers fast deployment, automatic optimizations, and free hosting.

### Steps:

1. **Push to GitHub** (if not already done)
```bash
git add .
git commit -m "Initial commit: Aara clinic website"
git push origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up or log in with GitHub
   - Click "New Project"
   - Select your repository
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Click "Deploy"

3. **Set Environment Variables** (if needed)
   - Go to Project Settings → Environment Variables
   - Add any required variables from `.env.example`

4. **Custom Domain** (optional)
   - In Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

### Vercel CLI Deployment:
```bash
npm install -g vercel
vercel
```

---

## Option 2: Netlify

### Steps:

1. **Build the project**
```bash
npm run build
```

2. **Deploy via Netlify UI**
   - Go to [netlify.com](https://netlify.com)
   - Sign up or log in
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `dist` folder
   - Site will be deployed

3. **Deploy via Git**
   - Connect your GitHub repository
   - Branch to deploy: main
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

4. **Custom Domain**
   - Site Settings → Domain Management
   - Add your custom domain

---

## Option 3: GitHub Pages

### Steps:

1. **Install gh-pages**
```bash
npm install --save-dev gh-pages
```

2. **Update package.json**
```json
{
  "homepage": "https://yourusername.github.io/aara-clinic",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. **Deploy**
```bash
npm run deploy
```

4. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages → /root
   - Save

---

## Option 4: Traditional Web Hosting (cPanel, etc.)

### Steps:

1. **Build the project**
```bash
npm run build
```

2. **Connect via FTP**
   - Use FileZilla or any FTP client
   - Upload contents of `dist` folder to `public_html` directory
   - Or `www` directory depending on hosting

3. **Important: Configure .htaccess** (for Apache servers)

Create `.htaccess` file in your public directory:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

4. **For Nginx servers**

Create nginx configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/aara-clinic;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## Post-Deployment Checklist

- [ ] Website loads correctly
- [ ] All pages accessible (Home, About, Services, Appointment, Gallery, Contact)
- [ ] Navigation menu works
- [ ] Forms functional
- [ ] WhatsApp links work
- [ ] Responsive on mobile devices
- [ ] SEO meta tags present
- [ ] Google Analytics (if using)
- [ ] SSL certificate installed (HTTPS)
- [ ] Contact information correct
- [ ] Contact forms receive submissions

---

## Configuration for Production

### Environment Variables

Create `.env.production.local`:
```
VITE_API_URL=https://yourdomain.com
VITE_CLINIC_PHONE=+91XXXXXXXXXX
VITE_CLINIC_EMAIL=your@email.com
VITE_WHATSAPP_NUMBER=919876543210
```

### Performance Optimization

1. **Enable gzip compression** (most hosts do this by default)
2. **Set cache headers** (configure via hosting provider)
3. **Use CDN** (optional but recommended)
4. **Monitor performance** with Google PageSpeed

---

## Email Form Integration

For appointment and contact forms to send emails, integrate with:

### Option A: EmailJS (Simple, No Backend)
```bash
npm install @emailjs/browser
```

### Option B: Firebase Functions
- Set up Firebase project
- Create Cloud Functions for email handling
- Update form submission handlers

### Option C: Backend API
- Set up Node.js/Express server
- Deploy to Heroku, Railway, or similar
- Handle form submissions via API

---

## Troubleshooting Deployment Issues

### Issue: 404 errors after deployment
**Solution**: Ensure `.htaccess` or `nginx` configuration for SPA routing is correct.

### Issue: Styles not loading
**Solution**: Check that asset paths in CSS are relative, not absolute.

### Issue: Images not showing
**Solution**: Use relative paths: `./images/` not `/images/`

### Issue: API calls failing
**Solution**: Update `VITE_API_URL` in environment variables and CORS settings.

---

## Continuous Deployment

For automatic deployments whenever you push to GitHub:

### With Vercel:
- Already enabled by default
- Push to main branch → automatic deployment

### With Netlify:
- Connect GitHub repository
- Enable "Build on push"
- Automatic deployments on commits

### Manual workflow with GitHub Actions:
See `.github/workflows/deploy.yml` for automated deployment.

---

## Rollback Instructions

### Vercel:
1. Go to Project → Deployments
2. Click on previous deployment
3. Click "Rollback to this deployment"

### Netlify:
1. Go to Deploys
2. Click on previous deploy
3. Click "Publish deploy log"

---

## Monitoring & Maintenance

- Check deployment status regularly
- Monitor error logs
- Keep dependencies updated: `npm update`
- Regular backups of code and database
- Monitor page load times

---

## Security Best Practices

- Keep `.env` file out of version control (already in `.gitignore`)
- Use HTTPS for all connections
- Keep dependencies updated
- Regularly review dependencies: `npm audit`
- Fix vulnerabilities: `npm audit fix`

---

## Support & Troubleshooting

For deployment issues, contact:
- Vercel Support: [vercel.com/support](https://vercel.com/support)
- Netlify Support: [netlify.com/support](https://netlify.com/support)
- GitHub Pages: [docs.github.com/pages](https://docs.github.com/pages)

---

**Last Updated**: May 15, 2026

Good luck with your deployment! 🚀
