"use server"

import { getDBConnection } from "@/lib/db";
import { Blog } from "@/entities/Blog";

export async function getBlogs() {
  const db = await getDBConnection();
  const blogRepo = db.getRepository(Blog);
  const blogs = await blogRepo.find({
    order: { id: "DESC" }
  });
  // Convert TypeORM entities to plain objects
  return blogs.map(blog => ({ ...blog }));
}

export async function getBlogBySlug(slug: string) {
  const db = await getDBConnection();
  const blogRepo = db.getRepository(Blog);
  const blog = await blogRepo.findOne({
    where: { slug }
  });
  return blog ? { ...blog } : null;
}

export async function getBlogCategories() {
    const db = await getDBConnection();
    const blogRepo = db.getRepository(Blog);
    const categories = await blogRepo
      .createQueryBuilder("blog")
      .select("DISTINCT blog.category", "category")
      .getRawMany();
    
    return ["All", ...categories.map(c => c.category)];
}
