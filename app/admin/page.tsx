"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getBlogPosts, getCategories } from "@/lib/blog-storage";
import { FileText, FolderOpen, TrendingUp, Users } from "lucide-react";

import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalPosts: 0,
    totalCategories: 0,
    recentPosts: 0,
  });

  useEffect(() => {
    const posts = getBlogPosts();
    const categories = getCategories();
    const recentPosts = posts.filter(
      (post) =>
        new Date(post.createdAt) >
        new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    ).length;

    setStats({
      totalPosts: posts.length,
      totalCategories: categories.length,
      recentPosts,
    });
  }, []);

  const statCards = [
    {
      title: "Total Posts",
      value: stats.totalPosts,
      description: "Published blog posts",
      icon: FileText,
      color: "text-primary",
    },
    {
      title: "Categories",
      value: stats.totalCategories,
      description: "Available categories",
      icon: FolderOpen,
      color: "text-secondary",
    },
    {
      title: "Recent Posts",
      value: stats.recentPosts,
      description: "Posts in last 7 days",
      icon: TrendingUp,
      color: "text-accent",
    },
    {
      title: "Active Users",
      value: 1,
      description: "Admin users",
      icon: Users,
      color: "text-muted-foreground",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome to your blog administration panel
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">
                {stat.value}
              </div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-card-foreground">
              Quick Actions
            </CardTitle>
            <CardDescription>
              Common tasks you might want to perform
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <a
              href="/admin/create"
              className="block w-full p-3 text-left rounded-md border border-border hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <div className="font-medium">Create New Post</div>
              <div className="text-sm text-muted-foreground">
                Start writing a new blog post
              </div>
            </a>
            <a
              href="/admin/categories"
              className="block w-full p-3 text-left rounded-md border border-border hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <div className="font-medium">Manage Categories</div>
              <div className="text-sm text-muted-foreground">
                Add or edit blog categories
              </div>
            </a>
            <a
              href="/admin/posts"
              className="block w-full p-3 text-left rounded-md border border-border hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <div className="font-medium">View All Posts</div>
              <div className="text-sm text-muted-foreground">
                Manage existing blog posts
              </div>
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-card-foreground">
              Recent Activity
            </CardTitle>
            <CardDescription>Latest changes to your blog</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.totalPosts === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No blog posts yet. Create your first post to get started!
                </p>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-secondary"></div>
                    <span className="text-sm text-foreground">
                      {stats.totalPosts} blog posts created
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-accent"></div>
                    <span className="text-sm text-foreground">
                      {stats.totalCategories} categories available
                    </span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
