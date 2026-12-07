import type { EventItem } from "@/types/content";

// PLACEHOLDER events.
export const events: EventItem[] = [
  {
    id: "e1",
    slug: "community-lecture",
    title: {
      en: "Community Lecture (placeholder)",
      bn: "কমিউনিটি আলোচনা (প্লেসহোল্ডার)",
    },
    excerpt: {
      en: "Placeholder: short description of the event.",
      bn: "প্লেসহোল্ডার: অনুষ্ঠানের সংক্ষিপ্ত বিবরণ।",
    },
    image: "/images/placeholder-landscape.svg",
    startsAt: "2027-01-15T16:00:00",
    time: "04:00 PM – 06:00 PM",
    location: { en: "IRO Center, City", bn: "IRO কেন্দ্র, শহর" },
    isPublished: true,
  },
  {
    id: "e2",
    slug: "study-circle",
    title: {
      en: "Weekly Study Circle (placeholder)",
      bn: "সাপ্তাহিক স্টাডি সার্কেল (প্লেসহোল্ডার)",
    },
    excerpt: {
      en: "Placeholder: short description of the event.",
      bn: "প্লেসহোল্ডার: অনুষ্ঠানের সংক্ষিপ্ত বিবরণ।",
    },
    image: "/images/placeholder-landscape.svg",
    startsAt: "2027-01-22T10:00:00",
    time: "10:00 AM – 12:00 PM",
    location: { en: "IRO Center, City", bn: "IRO কেন্দ্র, শহর" },
    isPublished: true,
  },
];
