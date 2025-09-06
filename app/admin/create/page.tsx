import { BlogWizard } from "@/components/blog/blog-wizard"

export default function CreateBlogPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Create New Blog Post</h1>
        <p className="text-muted-foreground mt-2">Follow the steps below to create and publish your new blog post</p>
      </div>

      <BlogWizard />
    </div>
  )
}
