import type { Post } from "@/types/content";

const body = {
  en: "Placeholder article text. Replace it with real content in the admin dashboard.\n\nA second paragraph shows how long-form text is laid out on the article page.",
  bn: "প্লেসহোল্ডার লেখা। অ্যাডমিন ড্যাশবোর্ড থেকে এটি আসল লেখা দিয়ে বদলে নিন।\n\nদ্বিতীয় অনুচ্ছেদটি দেখায় নিবন্ধের পাতায় দীর্ঘ লেখা কেমন দেখায়।",
};

// PLACEHOLDER posts.
export const posts: Post[] = [
  {
    id: "post-1",
    slug: "welcome-to-iro",
    type: "blog",
    title: {
      en: "Welcome to IRO (placeholder)",
      bn: "IRO-তে স্বাগতম (প্লেসহোল্ডার)",
    },
    excerpt: {
      en: "A short introduction to our work.",
      bn: "আমাদের কাজের সংক্ষিপ্ত পরিচিতি।",
    },
    content: body,
    category: { en: "Knowledge", bn: "জ্ঞান" },
    coverImage: "/images/placeholder-landscape.svg",
    author: "IRO Editorial",
    publishedAt: "2026-11-20",
    isPublished: true,
  },
  {
    id: "post-2",
    slug: "why-authentic-knowledge-matters",
    type: "blog",
    title: {
      en: "Why authentic knowledge matters (placeholder)",
      bn: "খাঁটি জ্ঞান কেন গুরুত্বপূর্ণ (প্লেসহোল্ডার)",
    },
    excerpt: {
      en: "A placeholder article excerpt.",
      bn: "একটি প্লেসহোল্ডার নিবন্ধের সারাংশ।",
    },
    content: body,
    category: { en: "Knowledge", bn: "জ্ঞান" },
    coverImage: "/images/placeholder-landscape.svg",
    author: "IRO Editorial",
    publishedAt: "2026-11-05",
    isPublished: true,
  },
  {
    id: "post-3",
    slug: "new-study-circle-announced",
    type: "news",
    title: {
      en: "New study circle announced (placeholder)",
      bn: "নতুন স্টাডি সার্কেলের ঘোষণা (প্লেসহোল্ডার)",
    },
    excerpt: {
      en: "A placeholder news excerpt.",
      bn: "একটি প্লেসহোল্ডার সংবাদের সারাংশ।",
    },
    content: body,
    category: { en: "Announcements", bn: "ঘোষণা" },
    coverImage: "/images/placeholder-landscape.svg",
    author: "IRO Media",
    publishedAt: "2026-10-28",
    isPublished: true,
  },
  {
    id: "post-4",
    slug: "community-relief-update",
    type: "news",
    title: {
      en: "Community relief update (placeholder)",
      bn: "কমিউনিটি ত্রাণ হালনাগাদ (প্লেসহোল্ডার)",
    },
    excerpt: {
      en: "A placeholder news excerpt.",
      bn: "একটি প্লেসহোল্ডার সংবাদের সারাংশ।",
    },
    content: body,
    category: { en: "Social Work", bn: "সমাজসেবা" },
    coverImage: "/images/placeholder-landscape.svg",
    author: "IRO Media",
    publishedAt: "2026-10-10",
    isPublished: false,
  },
];
