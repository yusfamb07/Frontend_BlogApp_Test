import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User } from "lucide-react"
import type { BlogPost } from "@/lib/types"

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Card className="h-full hover:shadow-xl transition-all duration-300 border-slate-200 bg-gradient-to-br from-white to-slate-50 hover:from-blue-50 hover:to-indigo-50">
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="text-xs">
            {post.category}
          </Badge>
          <div className="flex items-center text-xs text-slate-500">
            <Calendar className="h-3 w-3 mr-1" />
            {formatDate(post.createdAt)}
          </div>
        </div>
        <CardTitle className="text-xl leading-tight">
          <Link href={`/blog/${post.id}`} className="hover:text-indigo-600 transition-colors text-slate-800">
            {post.title}
          </Link>
        </CardTitle>
        <CardDescription className="flex items-center text-sm text-slate-600">
          <User className="h-3 w-3 mr-1" />
          {post.author}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">{post.summary}</p>
        <Link
          href={`/blog/${post.id}`}
          className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors inline-flex items-center"
        >
          Read more →
        </Link>
      </CardContent>
    </Card>
  )
}
