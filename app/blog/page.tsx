"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BlogHeader } from "@/components/blog/blog-header";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, Calendar, User, ArrowRight } from "lucide-react";
import { getBlogPosts, getCategories } from "@/lib/blog-storage";
import type { BlogPost } from "@/lib/types";
import Link from "next/link";

export default function BlogListPage() {
  const searchParams = useSearchParams();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams?.get("category") || "all"
  );

  useEffect(() => {
    const blogPosts = getBlogPosts();
    const blogCategories = getCategories();

    setPosts(blogPosts);
    setCategories(["all", ...blogCategories.map((cat) => cat.name)]);
  }, []);

  useEffect(() => {
    let filtered = posts;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((post) => post.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredPosts(filtered);
  }, [posts, selectedCategory, searchTerm]);

  const categoryColors: Record<string, string> = {
    Tech: "bg-blue-500 text-white",
    Travel: "bg-green-500 text-white",
    Food: "bg-red-500 text-white",
    Lifestyle: "bg-purple-500 text-white",
    Business: "bg-orange-500 text-white",
    Default: "bg-gray-500 text-white",
  };

  const featuredPost = filteredPosts[0];
  const otherPosts = filteredPosts.slice(1);

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {featuredPost && (
          <section className="relative mb-16 mt-8">
            <div className="relative h-[500px] rounded-2xl overflow-hidden bg-gradient-to-r from-slate-900 to-slate-700">
              <div className="absolute inset-0 bg-black/20" />
              <img
                src={`/placeholder.svg?height=500&width=1200&query=modern city street scene for blog hero`}
                alt="Featured post"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex  items-center">
                <div className="max-w-2xl mx-auto px-8">
                  <div className="bg-white rounded-lg p-5 shadow-2xl">
                    <h2 className="text-xl font-bold mb-3">Recent Posts</h2>

                    <h1 className="text-3xl font-bold text-foreground mb-4 text-balance">
                      {featuredPost.title}
                    </h1>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(featuredPost.createdAt).toLocaleDateString()}
                      </span>
                      <span>•</span>
                      <Badge
                        className={
                          categoryColors[featuredPost.category] ||
                          categoryColors["Default"]
                        }
                      >
                        {featuredPost.category}
                      </Badge>{" "}
                    </div>
                    <p className="text-muted-foreground mb-6 text-pretty">
                      {featuredPost.summary}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <Button asChild>
                        <Link href={`/blog/${featuredPost.id}`}>
                          Read More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="mb-16">
          <div className="text-center mb-8">
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">
              Browse and read the latest stuff
            </p>
            <h2 className="text-3xl font-bold text-foreground">
              Latest Stories
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {otherPosts.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {otherPosts.map((post) => (
                <article
                  key={post.id}
                  className="group cursor-pointer bg-white rounded-lg p-5 shadow-md hover:shadow-lg transition-shadow"
                >
                  <Link href={`/blog/${post.id}`}>
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors text-balance">
                        {post.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>
                          {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                        <span>•</span>

                        <Badge
                          className={
                            categoryColors[post.category] ||
                            categoryColors["Default"]
                          }
                        >
                          {post.category}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
                        {post.summary}
                      </p>
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                        </div>

                        <Button asChild>
                          <Link href={`/blog/${post.id}`}>
                            Read More <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-foreground mb-2">
                No posts found
              </h3>
              <p className="text-muted-foreground">
                {posts.length === 0
                  ? "No blog posts have been created yet."
                  : "Try adjusting your search or filter criteria."}
              </p>
            </div>
          )}

          {otherPosts.length > 6 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                More Posts
              </Button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
