# Deployment Guide: WordPress Headless CMS + React App

## Prerequisites
- Web hosting with cPanel or similar
- Domain name
- Basic knowledge of WordPress

## Step 1: WordPress Setup

### 1.1 Install WordPress
1. **Access your hosting cPanel**
2. **Install WordPress** using the one-click installer
3. **Choose a subdomain** like `cms.yourdomain.com` or `admin.yourdomain.com`
4. **Complete WordPress installation** with admin username/password

### 1.2 Install Required Plugins
1. **Login to WordPress admin** (`cms.yourdomain.com/wp-admin`)
2. **Go to Plugins > Add New**
3. **Install and activate these plugins:**
   - Advanced Custom Fields (ACF) Pro (paid plugin)
   - Custom Post Type UI
   - JWT Authentication for WP REST API
   - WP CORS

### 1.3 Configure WordPress
1. **Go to Settings > Permalinks**
   - Select "Post name" (/%postname%/)
   - Click "Save Changes"

2. **Go to Settings > Reading**
   - Set "Your homepage displays" to "A static page"
   - Create a "Homepage" page and select it

3. **Go to Settings > Discussion**
   - Uncheck "Allow people to post comments on new articles" (optional)

### 1.4 Add Custom Post Types
1. **Go to CPT UI > Add/Edit Post Types**
2. **Create these post types:**
   - **Courses** (slug: `courses`)
   - **Services** (slug: `services`) 
   - **Testimonials** (slug: `testimonials`)
   - **FAQ** (slug: `faq`)

3. **For each post type, enable:**
   - REST API support
   - Featured images
   - Excerpts (where applicable)

### 1.5 Add Custom Fields
1. **Go to Custom Fields > Add New**
2. **Create field groups for:**
   - **Courses**: Duration, Level, Price
   - **Services**: Icon, Features, Pricing
   - **Testimonials**: Customer Name, Rating, Company

### 1.6 Test API Endpoints
Visit these URLs to test your API:
- `https://cms.yourdomain.com/wp-json/wp/v2/courses`
- `https://cms.yourdomain.com/wp-json/wp/v2/services`
- `https://cms.yourdomain.com/wp-json/wp/v2/testimonials`

## Step 2: React App Configuration

### 2.1 Environment Variables
Create a `.env` file in your React project root:

```bash
# WordPress API URL
REACT_APP_WORDPRESS_API_URL=https://cms.yourdomain.com/wp-json/wp/v2

# WordPress Admin URL
REACT_APP_WORDPRESS_ADMIN_URL=https://cms.yourdomain.com/wp-admin

# Site URL
REACT_APP_SITE_URL=https://yourdomain.com

# Environment
NODE_ENV=production
```

### 2.2 Update API Configuration
1. **Open `src/services/wordpressApi.ts`**
2. **Update the default API URL** to match your WordPress installation
3. **Test the connection** by running your app locally

### 2.3 Build the App
```bash
npm run build
```

## Step 3: Deploy React App

### Option A: Netlify (Recommended)
1. **Push your code to GitHub**
2. **Connect Netlify to your GitHub repo**
3. **Set build command:** `npm run build`
4. **Set publish directory:** `dist`
5. **Set environment variables** in Netlify dashboard
6. **Deploy!**

### Option B: Vercel
1. **Push your code to GitHub**
2. **Import project to Vercel**
3. **Set build command:** `npm run build`
4. **Set output directory:** `dist`
5. **Set environment variables** in Vercel dashboard
6. **Deploy!**

### Option C: Traditional Hosting
1. **Upload the `dist` folder** to your hosting
2. **Set up domain/subdomain** pointing to the folder
3. **Configure environment variables** (if supported)

## Step 4: Content Management

### 4.1 Add Initial Content
1. **Login to WordPress admin**
2. **Add your first courses, services, testimonials**
3. **Create the homepage content**
4. **Add blog posts**

### 4.2 Content Workflow
1. **Content owners login** to `cms.yourdomain.com/wp-admin`
2. **Add/edit content** using familiar WordPress interface
3. **Publish content** - automatically appears on your React website
4. **Manage media** through WordPress media library

### 4.3 User Roles
- **Administrator**: Full access to everything
- **Editor**: Can publish and manage content
- **Author**: Can publish their own content
- **Contributor**: Can write but not publish

## Step 5: Testing & Maintenance

### 5.1 Test Everything
- [ ] WordPress API endpoints work
- [ ] React app loads content from WordPress
- [ ] Content updates appear on website
- [ ] Media/images load correctly
- [ ] Mobile responsiveness works

### 5.2 Security
- [ ] Strong admin passwords
- [ ] Two-factor authentication enabled
- [ ] Regular WordPress updates
- [ ] Security plugin installed
- [ ] Regular backups

### 5.3 Performance
- [ ] Caching enabled
- [ ] Images optimized
- [ ] CDN configured (optional)
- [ ] Database optimized

## Troubleshooting

### Common Issues

#### API Not Working
- Check WordPress REST API is enabled
- Verify CORS settings
- Check if plugins are conflicting

#### Content Not Loading
- Verify API endpoints return data
- Check environment variables
- Test API calls in browser

#### Build Errors
- Check Node.js version compatibility
- Verify all dependencies installed
- Check TypeScript compilation

#### Deployment Issues
- Verify build output directory
- Check hosting requirements
- Verify domain configuration

## Support

### WordPress Issues
- WordPress.org support forums
- Plugin documentation
- Hosting provider support

### React/Deployment Issues
- Check browser console for errors
- Verify environment variables
- Test API endpoints manually

## Next Steps

1. **Set up monitoring** for your website
2. **Configure analytics** (Google Analytics, etc.)
3. **Set up email marketing** integration
4. **Plan content calendar** and publishing schedule
5. **Train content owners** on WordPress usage

## Success Metrics

- ✅ Website loads content from WordPress
- ✅ Content owners can manage content easily
- ✅ Website performance is good
- ✅ Content updates are immediate
- ✅ Mobile experience works well

Your WordPress headless CMS is now ready! Content owners can manage everything through the familiar WordPress interface, while your React app provides a modern, fast user experience.
