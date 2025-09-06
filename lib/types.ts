export interface BlogFormData {
  title: string;
  author: string;
  summary: string;
  category: string;
  content: string;
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  summary: string;
  category: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
}

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: "1",
    name: "Tech",
    description: "Technology and programming related posts",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Lifestyle",
    description: "Lifestyle and personal development posts",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Business",
    description: "Business and entrepreneurship posts",
    createdAt: new Date().toISOString(),
  },
];

export const DEFAULT_BLOG_POSTS: BlogPost[] = [
  {
    id: "101",
    title: "Getting Started with TypeScript",
    author: "Jane Doe",
    summary:
      "An introduction to TypeScript, its benefits, and how to get started.",
    category: "Tech",
    content:
      "TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It helps developers catch errors early and build more maintainable applications...",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "102",
    title: "10 Daily Habits for a Healthier Lifestyle",
    author: "John Smith",
    summary: "Simple daily practices to improve your health and well-being.",
    category: "Lifestyle",
    content:
      "A healthy lifestyle doesn’t have to be complicated. By building small habits such as drinking enough water, regular exercise, and practicing mindfulness...",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "103",
    title: "The Future of AI in Business",
    author: "Sarah Johnson",
    summary: "Exploring how AI is transforming modern businesses.",
    category: "Business",
    content:
      "Artificial Intelligence (AI) is no longer just a buzzword. From customer service chatbots to predictive analytics, businesses are leveraging AI to gain a competitive edge...",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "104",
    title: "Mastering React Hooks",
    author: "Michael Brown",
    summary: "A deep dive into React Hooks and how to use them effectively.",
    category: "Tech",
    content:
      "React Hooks allow you to use state and other React features without writing a class. They simplify your code and make components more reusable...",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "105",
    title: "Work-Life Balance in a Remote World",
    author: "Emily Davis",
    summary: "Tips on maintaining work-life balance while working remotely.",
    category: "Lifestyle",
    content:
      "Remote work offers flexibility but can blur the line between personal and professional life. Setting boundaries, creating a dedicated workspace, and scheduling downtime are essential...",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
