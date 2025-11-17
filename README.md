# K&D Pools - Seasonal Maintenance Plans Lead Generation Site

Professional pool maintenance lead generation website for Fredericksburg VA and surrounding areas. Built for high Lighthouse scores, conversion optimization, and easy integration with Builder.io.

## Features

### Core Functionality
- **Hero Section** - Compelling "We Keep Your Pool Clean So You Don't Have To" headline with prominent CTA
- **Plan Comparison** - Toggle between Monthly Plans and Seasonal Services with 3-tier pricing
- **Seasonal Timeline** - Visual journey through Spring Opening → Summer Maintenance → Fall Closing → Winter Protection
- **Common Problems Checklist** - 6 pool headache scenarios that resonate with homeowners
- **FAQ Accordion** - 8 local-specific questions with smooth animations
- **Lead Capture Form** - Comprehensive form with service type tracking and validation
- **Service Area Display** - Coverage map for Fredericksburg, Stafford, Spotsylvania, Culpeper
- **Mobile Sticky CTA** - Smart floating button that appears on scroll
- **Upsell Section** - Links to repair, renovation, and equipment upgrade services

### Performance Optimizations
- Inline critical CSS for instant first paint
- Lazy loading for images
- Debounced scroll handlers
- Intersection Observer for animations
- Optimized font loading with preconnect
- Minimal JavaScript dependencies (vanilla JS)
- WebP image format support
- Schema markup for SEO

### SEO Features
- LocalBusiness schema with service area
- FAQPage schema (dynamically generated)
- Service schema for maintenance plans
- Semantic HTML5 structure
- Meta descriptions and keywords
- Mobile-first responsive design
- Accessibility compliant (ARIA labels, keyboard navigation)

### Conversion Optimization
- Exit-intent popup (desktop only)
- Multiple CTAs throughout page
- Trust indicators in hero
- Social proof placement ready
- Progress tracking with TodoWrite
- Form validation with helpful error messages
- Auto-formatting phone numbers
- Analytics tracking hooks (GA4, Facebook Pixel)

## File Structure

```
maintenance-site/
├── index.html          # Main HTML file with all sections
├── styles.css          # Complete CSS with responsive design
├── script.js           # Interactive features and form handling
└── README.md          # This file
```

## Quick Start

### Local Development

1. **Open the site locally:**
   ```bash
   # Simply open index.html in a browser
   open index.html  # macOS
   start index.html # Windows
   ```

2. **Or use a local server for testing:**
   ```bash
   # Python 3
   python -m http.server 8000

   # Node.js (with npx)
   npx serve .

   # Then visit: http://localhost:8000
   ```

### Deploy to Hosting

#### Option 1: Netlify (Recommended)
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy from this directory
netlify deploy --prod
```

Or use drag-and-drop at [netlify.com/drop](https://app.netlify.com/drop)

#### Option 2: Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

#### Option 3: Traditional Hosting (cPanel, FTP)
1. Upload all files to your web root (`public_html` or `www`)
2. Ensure `index.html` is in the root directory
3. Set proper permissions (644 for files, 755 for directories)

### Builder.io Integration

This site is designed for easy import into Builder.io:

1. **Method 1: Import as Code Components**
   - Copy sections from `index.html` as individual components
   - Register components in Builder.io
   - Use Builder's visual editor to customize

2. **Method 2: Convert to React Components**
   ```bash
   # Each section can be converted to a React component
   # See conversion guide in Builder.io docs
   ```

3. **Method 3: Use as External HTML**
   - Host the site
   - Embed via iframe or import into Builder

## Form Integration

### Connect to Your CRM/Database

Edit `script.js` around line 210 to integrate with your backend:

#### Supabase Example:
```javascript
const response = await fetch('YOUR_SUPABASE_URL/rest/v1/leads', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'apikey': 'YOUR_SUPABASE_KEY',
        'Authorization': 'Bearer YOUR_SUPABASE_KEY'
    },
    body: JSON.stringify(data)
});
```

#### Webhook Example:
```javascript
const response = await fetch('YOUR_WEBHOOK_URL', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'X-API-Key': 'YOUR_SECRET_KEY'
    },
    body: JSON.stringify(data)
});
```

#### Email Service (SendGrid, Mailgun):
```javascript
const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_SENDGRID_KEY'
    },
    body: JSON.stringify({
        personalizations: [{
            to: [{ email: 'leads@kandpools.com' }]
        }],
        from: { email: 'noreply@kandpools.com' },
        subject: 'New Pool Maintenance Lead',
        content: [{
            type: 'text/plain',
            value: JSON.stringify(data, null, 2)
        }]
    })
});
```

### Form Data Structure

The form collects the following data:
```javascript
{
    fullName: string,
    phone: string (auto-formatted),
    email: string,
    city: string (dropdown),
    poolType: string,
    poolSize: string,
    serviceInterest: string,  // Service type for tracking
    frequency: string,
    currentIssues: string (optional),
    vacationHome: boolean,
    receiveUpdates: boolean,
    timestamp: ISO string,
    source: 'maintenance-site'
}
```

## Analytics Setup

### Google Analytics 4
Add to `<head>` in `index.html`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Facebook Pixel
Add to `<head>` in `index.html`:
```html
<!-- Facebook Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
</script>
```

## Customization Guide

### Contact Information
All contact information has been updated with K&D Pools' real details:
- **Phone**: (540) 940-0002
- **Address**: 4611 Carr Dr, Fredericksburg, VA 22408
- **Hours**: Mon-Fri 8am-5pm

### Modify Pricing
Edit the plan cards in `index.html` around lines 250-400:
```html
<div class="plan-price">
    <span class="price">$149</span>  <!-- Change this -->
    <span class="period">/month</span>
</div>
```

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --pool-blue: #0891b2;      /* Primary brand color */
    --pool-light: #67e8f9;     /* Accent highlights */
    --pool-dark: #155e75;      /* Dark blue */
    --accent: #10b981;         /* Success/check color */
}
```

### Add/Remove Service Areas
Edit the service areas section in `index.html` (around line 600):
```html
<div class="area-card">
    <h3>Your City</h3>
    <p>Description</p>
</div>
```

### Modify Plans
To add a 4th plan or change features, edit the `plan-card` sections and adjust the CSS grid if needed:
```css
.plans-container.active {
    grid-template-columns: repeat(4, 1fr);  /* Change from 3 to 4 */
}
```

## Performance Checklist

- [x] ~~Replace placeholder phone number and email~~ (Updated with real K&D Pools info)
- [ ] Add real images (use WebP format, max 200KB each)
- [ ] Configure form submission endpoint
- [ ] Add Google Analytics ID
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit (target 95+ score)
- [ ] Test form validation
- [ ] Verify schema markup in Google Rich Results Test
- [ ] Set up SSL certificate (HTTPS)
- [ ] Create sitemap.xml
- [ ] Submit to Google Search Console

## Lighthouse Optimization Tips

Current setup should achieve 95+ scores. To maintain performance:

1. **Performance**
   - Keep images under 200KB each
   - Use WebP format
   - Minimize JavaScript changes
   - Use CDN for static assets

2. **Accessibility**
   - All form inputs have labels
   - Color contrast ratios meet WCAG AA
   - Keyboard navigation supported
   - ARIA labels on interactive elements

3. **Best Practices**
   - HTTPS required for production
   - No console errors
   - Secure headers recommended

4. **SEO**
   - Meta descriptions present
   - Schema markup included
   - Mobile-friendly design
   - Semantic HTML structure

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari iOS 14+
- Chrome Android

Graceful degradation for older browsers included.

## Target Keywords

Optimized for:
- "pool maintenance Fredericksburg VA"
- "monthly pool service Spotsylvania"
- "seasonal pool opening closing Virginia"
- "pool cleaning service Stafford"
- "pool maintenance Culpeper VA"

## Schema Markup Included

1. **LocalBusiness** - Company info, service areas, hours
2. **FAQPage** - All FAQ items (dynamically generated)
3. **Service** - Each maintenance plan tier
4. **GeoCoordinates** - Service area mapping

## Mobile Optimization

- Responsive breakpoints at 768px and 480px
- Touch-friendly buttons (min 44px height)
- Sticky mobile CTA appears on scroll
- Simplified timeline layout on mobile
- Hamburger menu ready (if needed)

## Lead Tracking

Each form submission includes:
- `serviceInterest` field for tracking which plan they want
- `source: 'maintenance-site'` for attribution
- Timestamp for conversion tracking
- Vacation home flag for segmentation

## Support & Resources

- **Builder.io Docs**: https://www.builder.io/c/docs
- **Lighthouse**: https://developers.google.com/web/tools/lighthouse
- **Schema Validator**: https://validator.schema.org/
- **Rich Results Test**: https://search.google.com/test/rich-results

## License

Proprietary - K&D Pools Service. All rights reserved.

---

**Need Help?** Contact the development team or refer to the Builder.io documentation for component customization.
