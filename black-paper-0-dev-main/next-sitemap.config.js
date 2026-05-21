module.exports = {
    siteUrl: 'https://staging.blackpapers.in', // Replace with your actual domain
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