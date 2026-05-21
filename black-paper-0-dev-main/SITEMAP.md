# 🌐 Next.js SEO Setup with `next-sitemap`

This repository demonstrates how to configure **SEO-friendly sitemap and robots.txt** in a Next.js project using [`next-sitemap`](https://github.com/iamvishnusankar/next-sitemap).

---

## 🚀 Why `next-sitemap`?

Good SEO = More visibility in Google & Bing.  
With `next-sitemap`, you can:

- ✅ Automatically generate `sitemap.xml` and `robots.txt`
- ✅ Add dynamic routes (like `/blog/[slug]`)
- ✅ Customize SEO metadata (priority, changefreq, lastmod)
- ✅ Exclude sensitive routes (like `/admin`, `/api`)
- ✅ 100% compatible with Next.js App Router

---

## 📦 Installation

Install `next-sitemap` as a dev dependency:

```bash
npm install next-sitemap --save-dev
```

Or with Yarn:

```bash
yarn add next-sitemap --dev
```

---

## ⚙️ Configuration

Create a `next-sitemap.config.js` file in the **root** of your project:

```js
module.exports = {
  siteUrl: 'https://topagerankers.com', // Replace with your actual domain
  generateRobotsTxt: true,              // Creates robots.txt file
  sitemapSize: 5000,
  changefreq: 'daily',
  priority: 0.7,
  exclude: ['/admin/*', '/api/*'],      // Exclude specific paths

  // Optional: Add dynamic blog routes manually
  additionalPaths: async (config) => {
    const blogSlugs = ['post-1', 'post-2', 'post-3']; // Replace with actual slugs
    return blogSlugs.map((slug) => ({
      loc: `/blog/${slug}`,
      changefreq: 'daily',
      priority: 0.8,
      lastmod: new Date().toISOString(),
    }));
  }
};

// example runing tpr
module.exports = {
  siteUrl: 'https://topagerankers.com', // Replace with your actual domain
  generateRobotsTxt: true, // Generates robots.txt along with sitemap
  generateIndexSitemap: false, 
  sitemapSize: 1000, // Number of URLs per sitemap file
  changefreq: 'daily',
  priority: 0.7,
  exclude: ['/admin/*', '/api/*'], // Exclude certain paths if needed
  additionalPaths: async (config) => [
    // Add additional paths if necessary, e.g., for dynamic routes
  ],
};


//example testing
module.exports = {
  siteUrl: 'https://topagerankers.com',
  generateRobotsTxt: true,
  generateIndexSitemap: false,   // 👈 master index बनेगा
  sitemapSize: 1000,
  changefreq: 'daily',
  priority: 0.7,
  exclude: ['/admin/*', '/api/*'],

  transform: async (config, path) => {
    return {
      loc: path,
      changefreq: path === '/' ? 'daily' : 'weekly',
      priority: path === '/' ? 1.0 : 0.7,
      lastmod: new Date().toISOString(),
    };
  },

  // keep additionalPaths placeholder for later
  additionalPaths: async () => [],
};

```

---

## 📝 Update `package.json` Scripts

Add the following scripts:

```json
"scripts": {
  "presitemap": "node generate-routes.js",       // Optional: Generates dynamic slugs
  "sitemap": "npx next-sitemap",                 // Generates sitemap and robots.txt
  "prebuild": "npm run sitemap",                 // Runs sitemap before build
  "build": "next build",                         // Production build
  "postbuild": "echo '✅ Build complete!'",       // Optional: Post-build message
  "dev": "next dev",
  "start": "next start"
}
//example
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "postbuild": "npm run sitemap",  
    "start": "next start",
    "lint": "next lint",
    "sitemap": "npx next-sitemap"
  },
```

Now, when you run:

```bash
npm run build
```

It will:
1. Run `generate-routes.js` (if available)  
2. Generate `sitemap.xml` & `robots.txt`  
3. Build your Next.js app 🚀  

---

## 🧪 Local Testing

1. Run build:
   ```bash
   npm run build
   ```

2. Start production server:
   ```bash
   npm run start
   ```

3. Open browser:
   - `http://localhost:3000/sitemap.xml`
   - `http://localhost:3000/robots.txt`

---

## 🔍 SEO Best Practice

After deploying:

1. Go to [Google Search Console](https://search.google.com/search-console)  
2. Submit your sitemap URL:  

   ```
   https://yourdomain.com/sitemap.xml
   ```

This helps Google index your site faster ✅  

---

## 📁 `.gitignore` (Optional)

If you don’t want to commit generated files:

```
public/sitemap.xml
public/sitemap-*.xml
public/robots.txt
```

---

## 📌 Example Project Flow

```mermaid
flowchart TD
  A[Next.js Pages & Routes] --> B[next-sitemap]
  B -->|Generate| C[sitemap.xml]
  B -->|Generate| D[robots.txt]
  C --> E[Google Search Console]
  D --> F[Search Engines]
```

---

## 💡 Pro Tip

- Always keep your `siteUrl` updated with the correct production domain.  
- If you use **dynamic blogs/products**, create a `generate-routes.js` to fetch slugs from DB/API before sitemap build.  

---

✨ With this setup, your **Next.js project will be SEO-ready** out of the box!

