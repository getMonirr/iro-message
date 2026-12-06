import type { SiteSettings } from "@/types/content";

// PLACEHOLDER content. Replace from docs/prospectus.md (or edit in the admin).
export const settings: SiteSettings = {
  orgName: {
    en: "Islamic Research Organization",
    bn: "ইসলামিক রিসার্চ অর্গানাইজেশন",
  },
  orgShortName: "IRO",
  tagline: {
    en: "Spreading authentic Islamic knowledge to mankind",
    bn: "মানবজাতির কাছে খাঁটি ইসলামী জ্ঞান পৌঁছে দেওয়া",
  },
  logo: "/images/iro-logo.png",
  contact: {
    phone: "+880 0000-000000",
    email: "info@example.org",
    address: {
      en: "Street address, City, Country",
      bn: "রাস্তার ঠিকানা, শহর, দেশ",
    },
    shortAddress: { en: "City, Country", bn: "শহর, দেশ" },
  },
  social: [
    { platform: "facebook", url: "https://facebook.com/" },
    { platform: "x", url: "https://x.com/" },
    { platform: "youtube", url: "https://youtube.com/" },
    { platform: "instagram", url: "https://instagram.com/" },
  ],
  nav: [
    { id: "home", label: { en: "Home", bn: "হোম" }, href: "/" },
    {
      id: "about",
      label: { en: "About", bn: "আমাদের সম্পর্কে" },
      href: "/about",
      children: [
        {
          id: "who",
          label: { en: "Who We Are", bn: "আমরা কারা" },
          href: "/about",
        },
        {
          id: "scholars",
          label: { en: "Scholars", bn: "আলেম ও গবেষক" },
          href: "/scholars",
        },
      ],
    },
    {
      id: "programs",
      label: { en: "Programs", bn: "কার্যক্রম" },
      href: "/programs",
    },
    { id: "events", label: { en: "Events", bn: "আয়োজন" }, href: "/events" },
    {
      id: "articles",
      label: { en: "Articles", bn: "প্রবন্ধ ও সংবাদ" },
      href: "/blog",
      children: [
        { id: "blog", label: { en: "Blog", bn: "ব্লগ" }, href: "/blog" },
        { id: "news", label: { en: "News", bn: "সংবাদ" }, href: "/news" },
      ],
    },
    {
      id: "contact",
      label: { en: "Contact", bn: "যোগাযোগ" },
      href: "/contact",
    },
  ],
  prayerTimes: {
    visible: true,
    items: [
      {
        id: "fajr",
        name: { en: "Fajr", bn: "ফজর" },
        begins: "05:00 AM",
        iqamah: "05:30 AM",
      },
      {
        id: "dhuhr",
        name: { en: "Dhuhr", bn: "যোহর" },
        begins: "12:10 PM",
        iqamah: "01:15 PM",
      },
      {
        id: "asr",
        name: { en: "Asr", bn: "আসর" },
        begins: "03:30 PM",
        iqamah: "04:15 PM",
      },
      {
        id: "maghrib",
        name: { en: "Maghrib", bn: "মাগরিব" },
        begins: "05:25 PM",
        iqamah: "05:30 PM",
      },
      {
        id: "isha",
        name: { en: "Isha", bn: "এশা" },
        begins: "06:45 PM",
        iqamah: "07:30 PM",
      },
      {
        id: "jummah",
        name: { en: "Jummah", bn: "জুমা" },
        begins: "12:30 PM",
        iqamah: "01:15 PM",
      },
    ],
  },
  footer: {
    about: {
      en: "A center that spreads authentic Islamic knowledge and serves the community through social activities.",
      bn: "খাঁটি ইসলামী জ্ঞান ছড়িয়ে দেওয়া এবং সামাজিক কার্যক্রমের মাধ্যমে সমাজের সেবা করাই আমাদের লক্ষ্য।",
    },
    quickLinks: [
      { label: { en: "About Us", bn: "আমাদের সম্পর্কে" }, href: "/about" },
      { label: { en: "Programs", bn: "কার্যক্রম" }, href: "/programs" },
      { label: { en: "Events", bn: "আয়োজন" }, href: "/events" },
      { label: { en: "Blog", bn: "ব্লগ" }, href: "/blog" },
      { label: { en: "Contact", bn: "যোগাযোগ" }, href: "/contact" },
    ],
    copyright: {
      en: "Islamic Research Organization (IRO). All rights reserved.",
      bn: "ইসলামিক রিসার্চ অর্গানাইজেশন (IRO)। সর্বস্বত্ব সংরক্ষিত।",
    },
  },
  footerCta: {
    visible: true,
    eyebrow: {
      en: "Become a part of our community",
      bn: "আমাদের পরিবারের অংশ হোন",
    },
    title: {
      en: "Inspired by our work? Join us today.",
      bn: "আমাদের কাজ ভালো লেগেছে? আজই আমাদের সাথে যুক্ত হোন।",
    },
    buttonLabel: { en: "Get in touch", bn: "যোগাযোগ করুন" },
    href: "/contact",
  },
  seo: {
    siteTitle: {
      en: "Islamic Research Organization (IRO)",
      bn: "ইসলামিক রিসার্চ অর্গানাইজেশন (IRO)",
    },
    description: {
      en: "IRO spreads authentic Islamic knowledge and serves people through education, research and social activities.",
      bn: "IRO শিক্ষা, গবেষণা ও সামাজিক কার্যক্রমের মাধ্যমে খাঁটি ইসলামী জ্ঞান ছড়িয়ে দেয় এবং মানুষের সেবা করে।",
    },
    ogImage: "/images/placeholder-landscape.svg",
  },
};
