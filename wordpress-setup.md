# WordPress Setup for THEEDYMMA BRAND

This project uses WordPress as a headless CMS and the React/Vite app as the public website.

WordPress manages:
- Courses
- Services
- Testimonials
- FAQs
- Blog posts
- Static page content
- Global site settings such as contact links, footer text, and navigation

The React app reads WordPress content through the REST API.

## 1. What You Need

- A WordPress install, ideally on a subdomain such as `cms.yourdomain.com`
- WordPress administrator access
- Hosting access through cPanel, SFTP, SSH, or a WordPress file manager plugin
- SSL enabled on the WordPress site
- The production website domain where the React app will be deployed

## 2. Recommended WordPress Structure

Use WordPress only as the CMS/admin area:

- Public website: `https://yourdomain.com`
- WordPress CMS: `https://cms.yourdomain.com`
- WordPress admin: `https://cms.yourdomain.com/wp-admin`
- WordPress API: `https://cms.yourdomain.com/wp-json/wp/v2`

You can also install WordPress in a subfolder, but a subdomain is cleaner for a headless setup.

## 3. Install WordPress

1. Log in to your hosting control panel.
2. Install WordPress on `cms.yourdomain.com` or your chosen CMS domain.
3. Create a strong administrator username and password.
4. Enable SSL for the CMS domain.
5. Log in at `https://cms.yourdomain.com/wp-admin`.

## 4. Add TheeDymma CMS Configuration

This repository includes [wordpress-config.php](wordpress-config.php). That file registers the custom post types, REST API fields, site settings endpoint, and editable JSON fields needed by the React app.

### Option A: Add as an MU Plugin

This is the recommended option because the configuration stays active even if the WordPress theme changes.

1. In your WordPress files, go to `wp-content`.
2. Create a folder named `mu-plugins` if it does not exist.
3. Upload `wordpress-config.php` into:

```text
wp-content/mu-plugins/wordpress-config.php
```

4. In WordPress admin, go to **Plugins > Must-Use** and confirm the file is listed.
5. Go to **Settings > Permalinks** and click **Save Changes** once.

### Option B: Add to the Active Theme

Use this only if you cannot create an MU plugin.

1. Open your active theme's `functions.php`.
2. Paste the contents of `wordpress-config.php` at the bottom.
3. Save the file.
4. Go to **Settings > Permalinks** and click **Save Changes** once.

## 5. WordPress Settings

In WordPress admin:

1. Go to **Settings > Permalinks**.
2. Select **Post name**.
3. Click **Save Changes**.
4. Go to **Settings > Discussion**.
5. Disable comments if the site does not need them.
6. Go to **Settings > Media** and set image sizes as needed.

## 6. Confirm Content Types

After adding `wordpress-config.php`, you should see these admin menu items:

- Courses
- Services
- Testimonials
- FAQs
- Posts
- Pages

The REST API endpoints should also work:

```text
https://cms.yourdomain.com/wp-json/wp/v2/courses
https://cms.yourdomain.com/wp-json/wp/v2/services
https://cms.yourdomain.com/wp-json/wp/v2/testimonials
https://cms.yourdomain.com/wp-json/wp/v2/faq
https://cms.yourdomain.com/wp-json/wp/v2/posts
https://cms.yourdomain.com/wp-json/wp/v2/pages
https://cms.yourdomain.com/wp-json/theedymma/v1/site-settings
```

Open each URL in a browser. A successful endpoint returns JSON, usually an empty array `[]` before content is added.

## 7. Add Site-Wide Settings

The PHP config creates a settings page at:

```text
Settings > TheeDymma Site
```

Paste JSON like this:

```json
{
  "brand_name": "THEEDYMMA BRAND",
  "tagline": "Importation training and business support",
  "phone": "+2340000000000",
  "whatsapp": "https://wa.me/2340000000000",
  "email": "hello@example.com",
  "instagram": "https://instagram.com/yourhandle",
  "facebook": "https://facebook.com/yourpage",
  "telegram": "https://t.me/yourchannel",
  "footer_description": "Practical importation training, services, and support.",
  "copyright": "(c) THEEDYMMA BRAND",
  "nav_items": [
    { "name": "Home", "path": "/" },
    { "name": "About", "path": "/about" },
    { "name": "Services", "path": "/services" },
    { "name": "Courses", "path": "/courses" },
    { "name": "Blog", "path": "/blog" },
    { "name": "FAQ", "path": "/faq" },
    { "name": "Contact", "path": "/contact" }
  ]
}
```

Save the settings, then test:

```text
https://cms.yourdomain.com/wp-json/theedymma/v1/site-settings
```

## 8. Add Content

### Courses

Go to **Courses > Add New**.

Use:
- Title for the course name
- Main editor for course description/content
- Featured image for the course image
- Excerpt for short summaries
- Course Details box for duration, level, and price
- React Website Fields box for extra structured data

Example `React Website Fields` JSON:

```json
{
  "category": "Importation",
  "features": ["Supplier sourcing", "Payment guidance", "Shipping support"],
  "modules": [
    {
      "title": "Getting Started",
      "duration": "1 hour",
      "lessons": ["Market overview", "Required capital", "Common mistakes"]
    }
  ],
  "cta_text": "Enroll Now"
}
```

### Services

Go to **Services > Add New**.

Use:
- Title for the service name
- Main editor for service description
- Featured image if needed
- React Website Fields for service features, pricing, icons, or CTA labels

Example:

```json
{
  "icon": "package",
  "price": "Contact for quote",
  "features": ["Supplier verification", "Order monitoring", "Shipping guidance"],
  "cta_text": "Request Service"
}
```

### Testimonials

Go to **Testimonials > Add New**.

Use:
- Title for the customer name
- Main editor for the testimonial text
- Featured image for the customer photo
- React Website Fields for rating, role, company, or location

Example:

```json
{
  "rating": 5,
  "role": "Student",
  "location": "Lagos"
}
```

### FAQs

Go to **FAQs > Add New**.

Use:
- Title for the question
- Main editor for the answer
- React Website Fields for category/order if needed

Example:

```json
{
  "category": "Courses",
  "order": 1
}
```

### Blog Posts

Use normal WordPress **Posts**.

Add:
- Title
- Main content
- Featured image
- Excerpt
- Categories
- Tags

## 9. Connect the React App

This is a Vite project. The environment variable must start with `VITE_`.

Create a `.env` file locally:

```bash
VITE_WORDPRESS_API_URL=https://cms.yourdomain.com/wp-json/wp/v2
```

For production, add the same variable in your deployment provider:

```bash
VITE_WORDPRESS_API_URL=https://cms.yourdomain.com/wp-json/wp/v2
```

Then build:

```bash
npm run build
```

The app reads this variable in [src/services/wordpressApi.ts](src/services/wordpressApi.ts).

## 10. Test the Connection

1. Confirm WordPress endpoints return JSON in the browser.
2. Run the React app locally:

```bash
npm run dev
```

3. Visit the local site.
4. Open the browser console.
5. Check that courses, services, testimonials, FAQs, posts, and settings load without API errors.

If content does not appear, verify:

- `VITE_WORDPRESS_API_URL` is correct
- WordPress permalinks are saved
- `wordpress-config.php` is active
- The content is published, not draft
- The WordPress site has SSL
- The browser console does not show CORS errors

## 11. Security Checklist

- Use strong administrator passwords.
- Enable two-factor authentication.
- Keep WordPress core, themes, and plugins updated.
- Install a backup plugin or enable host-level backups.
- Limit administrator accounts.
- Use HTTPS only.
- Replace wildcard CORS with your production domain once the final domain is known.

The current PHP config allows CORS from any origin to make development easier. For production, change:

```php
header("Access-Control-Allow-Origin: *");
```

to:

```php
header("Access-Control-Allow-Origin: https://yourdomain.com");
```

## 12. Can This Be Set Up Directly on WordPress?

Yes. I can help set it up directly if you provide one of these access methods:

- Temporary WordPress administrator access
- cPanel or hosting file manager access
- SFTP or SSH access to the WordPress files
- A screen share where you control the login and I guide the exact steps

With access, I can:

- Upload `wordpress-config.php` as an MU plugin
- Confirm the custom post types appear
- Save permalink settings
- Add initial site settings JSON
- Create starter Courses, Services, Testimonials, FAQs, Pages, and Blog posts
- Test the REST API endpoints
- Update the React app environment variable
- Run a local build to verify the integration

Do not paste permanent passwords into chat. Create a temporary admin user, remove it after setup, and avoid sharing payment or hosting billing access unless it is absolutely necessary.

## 13. Deployment Notes

For Vercel, Netlify, or similar static hosts:

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_WORDPRESS_API_URL`

For traditional hosting:

1. Run `npm run build`.
2. Upload the contents of `dist` to the public website root.
3. Keep WordPress installed separately on the CMS domain.

## 14. Final Verification Checklist

- WordPress admin opens at `/wp-admin`
- `wordpress-config.php` is active
- Courses, Services, Testimonials, and FAQs appear in admin
- Permalinks are set to **Post name**
- Site settings endpoint returns JSON
- Main WordPress REST endpoints return JSON
- React app has `VITE_WORDPRESS_API_URL`
- `npm run build` succeeds
- Deployed site loads WordPress content
