import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowLeft, Share2, Clock } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getBlogBySlug, getBlogs } from "@/lib/actions/blog"

interface PageProps {
  params: {
    slug: string
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = await getBlogBySlug(params.slug)

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 mt-[44px]">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog" className="inline-flex items-center text-white/80 hover:text-white mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>

            <div className="flex items-center space-x-4 mb-6">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                {post.category}
              </Badge>
              <div className="flex items-center space-x-2 text-white/80">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{post.title}</h1>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-white/80">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="border-white/30 text-white hover:bg-white/10 bg-transparent"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <img
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: post.content }} className="blog-content" />
            </div>

            {/* Call to Action */}
            <div className="mt-12 p-8 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg border">
              <h3 className="text-2xl font-bold mb-4">Ready to Scale Your Startup?</h3>
              <p className="text-muted-foreground mb-6">
                BlackPapers helps elite founders navigate the legal complexities of scaling in India. 
                From incorporation to Series A due diligence, we've got you covered.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="btn-gradient">Book a Legal Audit</Button>
                <Button variant="outline">Browse All Services</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export async function generateStaticParams() {
  const posts = await getBlogs()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}
