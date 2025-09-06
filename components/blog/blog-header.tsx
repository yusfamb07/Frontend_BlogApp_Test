"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Facebook, Twitter, Instagram } from "lucide-react";
import { getCategories } from "@/lib/blog-storage";
import { useEffect, useState } from "react";
import type { Category } from "@/lib/types";

export function BlogHeader() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          {/* Left side - Hamburger menu (mobile only) */}
          <div className="flex items-center lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="p-2">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64">
                <nav className="flex flex-col gap-4 mt-6 p-6">
                  <Link
                    href="/blog"
                    className="text-sm font-medium text-gray-700 hover:text-green-800 transition-colors uppercase tracking-wide"
                  >
                    All Posts
                  </Link>
                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/blog?category=${encodeURIComponent(
                        category.name
                      )}`}
                      className="text-sm font-medium text-gray-700 hover:text-green-800 transition-colors uppercase tracking-wide"
                    >
                      {category.name}
                    </Link>
                  ))}
                  <Link
                    href="/admin"
                    className="text-sm font-medium text-gray-700 hover:text-green-800 transition-colors uppercase tracking-wide"
                  >
                    Admin
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          {/* Center - Brand and tagline */}
          <div className="text-start">
            <Link href="/" className="block">
              <h1 className="text-3xl font-bold tracking-wider text-gray-900">
                MYBLOG
              </h1>
              <p className="text-xs text-gray-500 tracking-widest mt-1 uppercase">
                Sharing stories & thoughts
              </p>
            </Link>
          </div>

          {/* Right side - Social icons */}
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="p-2">
              <Facebook className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <Twitter className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <Instagram className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="border-t border-gray-100 py-4 hidden lg:block">
          <div className="flex justify-center space-x-8">
            <Link
              href="/blog"
              className="text-sm font-medium text-gray-700 hover:text-green-800 transition-colors uppercase tracking-wide"
            >
              All Posts
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/blog?category=${encodeURIComponent(category.name)}`}
                className="text-sm font-medium text-gray-700 hover:text-green-800 transition-colors uppercase tracking-wide"
              >
                {category.name}
              </Link>
            ))}
            <Link
              href="/admin"
              className="text-sm font-medium text-gray-700 hover:text-green-800 transition-colors uppercase tracking-wide"
            >
              Admin
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
