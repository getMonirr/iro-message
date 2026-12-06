import type { SiteSettings } from "@/types/content";

export const settings: SiteSettings = {
  orgName: {
    en: "Islamic Research Organization",
    bn: "ইসলামিক রিসার্চ অর্গানাইজেশন [VERIFY: official Bangla spelling]",
  },
  orgShortName: "IRO",
  tagline: {
    en: "Knowledge • Research • Dawah • Humanitarian Service [VERIFY: back cover uses Education]",
    bn: "জ্ঞান • গবেষণা • দাওয়াহ • মানবকল্যাণ [VERIFY: পেছনের প্রচ্ছদে ‘জ্ঞান’-এর বদলে ‘শিক্ষা’ রয়েছে]",
  },
  logo: "/images/logo-mark.svg",
  contact: {
    phone: "[TODO: official phone number not provided]",
    email: "[TODO: official email address not provided]",
    address: {
      en: "Kahalgoan, Fulbaria, Mymensingh (base area only; full address [TODO])",
      bn: "কাহালগাঁও, ফুলবাড়িয়া, ময়মনসিংহ (শুধু ভিত্তি এলাকা; পূর্ণ ঠিকানা [TODO])",
    },
    shortAddress: {
      en: "Kahalgoan, Fulbaria, Mymensingh (base area)",
      bn: "কাহালগাঁও, ফুলবাড়িয়া, ময়মনসিংহ (ভিত্তি এলাকা)",
    },
  },
  social: [],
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
    visible: false,
    items: [],
  },
  footer: {
    about: {
      en: "A non-political, non-profit Islamic institution dedicated to education, research, dawah and humanitarian service.",
      bn: "শিক্ষা, গবেষণা, দাওয়াহ ও মানবকল্যাণে নিবেদিত একটি অরাজনৈতিক, অলাভজনক ইসলামী প্রতিষ্ঠান।",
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
      en: "Get involved",
      bn: "অংশগ্রহণ করুন",
    },
    title: {
      en: "Help build a lasting legacy of knowledge and service.",
      bn: "জ্ঞান ও মানবকল্যাণের স্থায়ী উত্তরাধিকার গড়তে অংশ নিন।",
    },
    buttonLabel: { en: "Ways to participate", bn: "অংশগ্রহণের উপায়" },
    href: "/contact",
  },
  seo: {
    siteTitle: {
      en: "Islamic Research Organization (IRO)",
      bn: "ইসলামিক রিসার্চ অর্গানাইজেশন (IRO)",
    },
    description: {
      en: "Islamic Research Organization (IRO) is a non-political, non-profit institution dedicated to education, research, dawah and humanitarian service.",
      bn: "IRO একটি অরাজনৈতিক, অলাভজনক প্রতিষ্ঠান; শিক্ষা, গবেষণা, দাওয়াহ ও মানবকল্যাণে নিবেদিত।",
    },
    ogImage: "/images/logo-mark.svg",
  },
};
