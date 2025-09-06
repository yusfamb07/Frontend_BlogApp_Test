import {
  type BlogPost,
  type Category,
  DEFAULT_CATEGORIES,
  DEFAULT_BLOG_POSTS,
} from "./types";

const BLOG_POSTS_KEY = "blog_posts";
const CATEGORIES_KEY = "blog_categories";

// Blog Posts Storage
// Blog Posts Storage
export const getBlogPosts = (): BlogPost[] => {
  if (typeof window === "undefined") return DEFAULT_BLOG_POSTS;

  try {
    const posts = localStorage.getItem(BLOG_POSTS_KEY);
    if (!posts) {
      // Initialize with default blog posts
      localStorage.setItem(BLOG_POSTS_KEY, JSON.stringify(DEFAULT_BLOG_POSTS));
      return DEFAULT_BLOG_POSTS;
    }
    return JSON.parse(posts);
  } catch (error) {
    console.error("Error loading blog posts:", error);
    return DEFAULT_BLOG_POSTS;
  }
};

export const saveBlogPost = (
  post: Omit<BlogPost, "id" | "createdAt" | "updatedAt">
): BlogPost => {
  const newPost: BlogPost = {
    ...post,
    id: generateId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const posts = getBlogPosts();
  posts.unshift(newPost); // Add to beginning for newest first

  try {
    localStorage.setItem(BLOG_POSTS_KEY, JSON.stringify(posts));
    return newPost;
  } catch (error) {
    console.error("Error saving blog post:", error);
    throw new Error("Failed to save blog post");
  }
};

export const updateBlogPost = (
  id: string,
  updates: Partial<BlogPost>
): BlogPost | null => {
  const posts = getBlogPosts();
  const index = posts.findIndex((post) => post.id === id);

  if (index === -1) return null;

  const updatedPost = {
    ...posts[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  posts[index] = updatedPost;

  try {
    localStorage.setItem(BLOG_POSTS_KEY, JSON.stringify(posts));
    return updatedPost;
  } catch (error) {
    console.error("Error updating blog post:", error);
    throw new Error("Failed to update blog post");
  }
};

export const deleteBlogPost = (id: string): boolean => {
  const posts = getBlogPosts();
  const filteredPosts = posts.filter((post) => post.id !== id);

  if (filteredPosts.length === posts.length) return false;

  try {
    localStorage.setItem(BLOG_POSTS_KEY, JSON.stringify(filteredPosts));
    return true;
  } catch (error) {
    console.error("Error deleting blog post:", error);
    throw new Error("Failed to delete blog post");
  }
};

export const getBlogPostById = (id: string): BlogPost | null => {
  const posts = getBlogPosts();
  return posts.find((post) => post.id === id) || null;
};

// Categories Storage
export const getCategories = (): Category[] => {
  if (typeof window === "undefined") return DEFAULT_CATEGORIES;

  try {
    const categories = localStorage.getItem(CATEGORIES_KEY);
    if (!categories) {
      // Initialize with default categories
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(DEFAULT_CATEGORIES));
      return DEFAULT_CATEGORIES;
    }
    return JSON.parse(categories);
  } catch (error) {
    console.error("Error loading categories:", error);
    return DEFAULT_CATEGORIES;
  }
};

export const saveCategory = (
  category: Omit<Category, "id" | "createdAt">
): Category => {
  const newCategory: Category = {
    ...category,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };

  const categories = getCategories();
  categories.push(newCategory);

  try {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
    return newCategory;
  } catch (error) {
    console.error("Error saving category:", error);
    throw new Error("Failed to save category");
  }
};

export const deleteCategory = (id: string): boolean => {
  const categories = getCategories();
  const filteredCategories = categories.filter((cat) => cat.id !== id);

  if (filteredCategories.length === categories.length) return false;

  try {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(filteredCategories));
    return true;
  } catch (error) {
    console.error("Error deleting category:", error);
    throw new Error("Failed to delete category");
  }
};

// Utility function to generate unique IDs
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
