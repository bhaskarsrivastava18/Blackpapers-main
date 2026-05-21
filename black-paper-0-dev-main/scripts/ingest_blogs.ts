import "reflect-metadata";
import { AppDataSource } from "../lib/db";
import { Blog } from "../entities/Blog";
import fs from "fs";
import path from "path";

const BLOGS_DIR = path.join(process.cwd(), "data", "blogs");

async function ingest() {
  await AppDataSource.initialize();
  console.log("Database initialized");

  if (!fs.existsSync(BLOGS_DIR)) {
    console.error(`Blogs directory not found: ${BLOGS_DIR}`);
    return;
  }

  const files = fs.readdirSync(BLOGS_DIR).filter(f => f.endsWith(".md"));
  console.log(`Found ${files.length} blog files in ${BLOGS_DIR}`);

  const blogRepo = AppDataSource.getRepository(Blog);

  for (const file of files) {
    try {
      const filePath = path.join(BLOGS_DIR, file);
      const content = fs.readFileSync(filePath, "utf-8");

      // Robust Parser for both formats
      let title = "";
      let slug = "";
      let excerpt = "";
      let bodyContent = "";

      // Try New Format (H1 Title, ## URL SLUG)
      const h1Match = content.match(/^# (.*)/m);
      const slugMatchNew = content.match(/## URL SLUG\n`(.*)`/);
      const metaMatchNew = content.match(/## META DESCRIPTION\n([\s\S]*?)\n\n##/);

      // Try Legacy Format
      const titleMatchLegacy = content.match(/## 1\. SEO Titles\n1\. (.*)/);
      const slugMatchLegacy = content.match(/## 3\. URL Slug\n`(.*)`/);
      const metaMatchLegacy = content.match(/## 2\. Meta Descriptions\n1\. (.*)/);

      title = h1Match ? h1Match[1] : (titleMatchLegacy ? titleMatchLegacy[1] : "");
      slug = slugMatchNew ? slugMatchNew[1] : (slugMatchLegacy ? slugMatchLegacy[1] : "");
      excerpt = metaMatchNew ? metaMatchNew[1].trim() : (metaMatchLegacy ? metaMatchLegacy[1] : "");

      // Handle cases where slug is not in the content but in filename
      if (!slug) {
        slug = file.replace(".md", "");
      }

      // Content Extraction
      const blogSectionStart = content.indexOf("## 5. Complete Blog");
      const introSectionStart = content.indexOf("## INTRODUCTION");
      const faqSectionStart = content.indexOf("## 6. Frequently Asked Questions");
      const faqSectionStartNew = content.indexOf("## FAQs");

      if (blogSectionStart !== -1) {
        // Legacy format extraction
        const start = content.indexOf("\n", content.indexOf("\n", blogSectionStart) + 1);
        const end = faqSectionStart !== -1 ? faqSectionStart : content.length;
        bodyContent = content.substring(start, end).trim();
      } else if (introSectionStart !== -1) {
        // New format extraction (Start from Introduction, exclude metadata)
        const start = introSectionStart;
        const end = faqSectionStartNew !== -1 ? faqSectionStartNew : content.length;
        bodyContent = content.substring(start, end).trim();
      } else {
        // Fallback: use everything after the first few metadata lines
        bodyContent = content.substring(content.indexOf("---") !== -1 ? content.indexOf("---") : 0).trim();
      }

      if (!title || !slug) {
        console.warn(`Skipping ${file}: Missing title or slug`);
        continue;
      }

      // Determine category from filename or content
      let category = "General";
      const searchStr = (file + " " + title + " " + content).toLowerCase();
      if (searchStr.includes("private limited") || searchStr.includes("llp") || searchStr.includes("ngo") || searchStr.includes("registration")) category = "Business Registration";
      else if (searchStr.includes("gst") || searchStr.includes("tax") || searchStr.includes("income tax")) category = "Taxation";
      else if (searchStr.includes("compliance") || searchStr.includes("audit")) category = "Compliance";
      else if (searchStr.includes("trademark") || searchStr.includes("patent") || searchStr.includes("copyright")) category = "Intellectual Property";
      else if (searchStr.includes("funding") || searchStr.includes("venture") || searchStr.includes("invest")) category = "Venture Capital";
      else if (searchStr.includes("license") || searchStr.includes("certification") || searchStr.includes("noc")) category = "Licenses & Permits";

      // Convert Markdown-ish to HTML (very basic)
      let htmlContent = bodyContent
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/^\* (.*$)/gim, '<li>$1</li>')
        .replace(/^\d\. (.*$)/gim, '<li>$1</li>')
        .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
        .replace(/\n\n/g, '</p><p>')
        .replace(/^/, '<p>')
        .replace(/$/, '</p>');
      
      // Wrap lists (simplified)
      htmlContent = htmlContent.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');

      const blog = new Blog();
      blog.slug = slug;
      blog.title = title;
      blog.excerpt = excerpt;
      blog.category = category;
      blog.author = "BlackPapers Legal";
      blog.date = new Date().toISOString().split('T')[0];
      blog.readTime = `${Math.ceil(bodyContent.split(/\s+/).length / 200)} min read`;
      blog.content = htmlContent;
      blog.image = "/startup-funding-tax-planning.jpg"; // Default image

      // Upsert
      const existing = await blogRepo.findOneBy({ slug: blog.slug });
      if (existing) {
        Object.assign(existing, blog);
        await blogRepo.save(existing);
        console.log(`Updated: ${slug}`);
      } else {
        await blogRepo.save(blog);
        console.log(`Inserted: ${slug}`);
      }
    } catch (err) {
      console.error(`Error processing ${file}:`, err);
    }
  }

  console.log("Ingestion complete");
  process.exit(0);
}

ingest();
