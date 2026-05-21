import "reflect-metadata";
import { DataSource, EntitySchema } from "typeorm";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ARTIFACTS_DIR = "/Users/vishvendra/.gemini/antigravity/brain/ff4685b8-0583-49af-9294-f088a0d154d9";
const dbPath = path.resolve(process.cwd(), "data", "users.db");

const BlogEntity = new EntitySchema({
  name: "Blog",
  tableName: "blog",
  columns: {
    id: { primary: true, type: "int", generated: true },
    slug: { type: "varchar", unique: true },
    title: { type: "varchar" },
    excerpt: { type: "text" },
    category: { type: "varchar" },
    author: { type: "varchar" },
    date: { type: "varchar" },
    readTime: { type: "varchar" },
    image: { type: "varchar", nullable: true },
    content: { type: "text" }
  }
});

const AppDataSource = new DataSource({
  type: "sqlite",
  database: dbPath,
  entities: [BlogEntity],
  synchronize: true,
  logging: false
});

async function ingest() {
  await AppDataSource.initialize();
  console.log("Database initialized at", dbPath);

  const files = fs.readdirSync(ARTIFACTS_DIR).filter(f => f.startsWith("blog_") && f.endsWith(".md"));
  console.log(`Found ${files.length} blog artifacts`);

  const blogRepo = AppDataSource.getRepository("Blog");

  for (const file of files) {
    try {
      const filePath = path.join(ARTIFACTS_DIR, file);
      const content = fs.readFileSync(filePath, "utf-8");

      const titleMatch = content.match(/## 1\. SEO Titles\n1\. (.*)/);
      const slugMatch = content.match(/## 3\. URL Slug\n`(.*)`/);
      const metaMatch = content.match(/## 2\. Meta Descriptions\n1\. (.*)/);
      
      const blogSectionStart = content.indexOf("## 5. Complete Blog");
      const faqSectionStart = content.indexOf("## 6. Frequently Asked Questions");
      
      let bodyContent = "";
      if (blogSectionStart !== -1) {
        const lines = content.split('\n');
        let startLine = -1;
        for(let i=0; i<lines.length; i++) {
            if(lines[i].includes("## 5. Complete Blog")) {
                startLine = i + 2;
                break;
            }
        }
        
        let endLine = lines.length;
        for(let i=startLine; i<lines.length; i++) {
            if(lines[i].includes("## 6. Frequently Asked Questions") || lines[i].includes("---")) {
                if (i > startLine + 10) { // Ensure it's not the first separator
                    endLine = i;
                    break;
                }
            }
        }
        
        bodyContent = lines.slice(startLine, endLine).join('\n').trim();
      }

      if (!titleMatch || !slugMatch) continue;

      const slug = slugMatch[1];
      const title = titleMatch[1];
      const excerpt = metaMatch ? metaMatch[1] : "";

      let category = "General";
      if (file.includes("private_limited") || file.includes("llp") || file.includes("ngo")) category = "Business Registration";
      else if (file.includes("gst") || file.includes("tax")) category = "Taxation";
      else if (file.includes("compliance")) category = "Compliance";
      else if (file.includes("trademark") || file.includes("patent") || file.includes("ip_")) category = "Intellectual Property";
      else if (file.includes("funding") || file.includes("equity") || file.includes("venture") || file.includes("esop")) category = "Venture Capital";
      else if (file.includes("governance") || file.includes("director")) category = "Corporate Governance";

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
      
      htmlContent = htmlContent.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');

      const blog = {
        slug,
        title,
        excerpt,
        category,
        author: "BlackPapers Legal",
        date: new Date().toISOString().split('T')[0],
        readTime: `${Math.ceil(bodyContent.split(/\s+/).length / 200)} min read`,
        content: htmlContent,
        image: "/startup-funding-tax-planning.jpg"
      };

      const existing = await blogRepo.findOne({ where: { slug: blog.slug } });
      if (existing) {
        await blogRepo.update({ slug: blog.slug }, blog);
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
