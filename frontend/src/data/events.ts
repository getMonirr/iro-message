import type { EventItem } from "@/types/content";

// Prospectus-backed recurring activities. Replace illustrative photos and
// add confirmed dates, times, locations, and enrollment details before launch.
export const events: EventItem[] = [
  {
    id: "event-quran-classes",
    slug: "quran-and-fard-ayn-classes",
    status: "ongoing",
    title: {
      en: "Quran & Fard 'Ayn Classes",
      bn: "কুরআন ও ফরযে 'আইন শিক্ষা",
    },
    excerpt: {
      en: "Ramadan learning sessions in Quran recitation and essential Islamic knowledge.",
      bn: "রমাদানে কুরআন তিলাওয়াত ও প্রয়োজনীয় দ্বীনি জ্ঞান শেখার কার্যক্রম।",
    },
    content: {
      en: "IRO runs Quran and Fard 'Ayn learning sessions during Ramadan at learning centers. The program covers Quran recitation and essential knowledge for Muslim life. A year-round course for young people and adults is planned.",
      bn: "IRO রমাদানে বিভিন্ন শিক্ষা কেন্দ্রে কুরআন ও ফরযে 'আইন শিক্ষার আয়োজন করে। এতে কুরআন তিলাওয়াত এবং একজন মুসলিমের জীবনের জন্য জরুরি জ্ঞান শেখানো হয়। যুবক ও বয়স্কদের জন্য বছরব্যাপী কোর্সের পরিকল্পনা রয়েছে।",
    },
    image: "/images/program-quran-education.jpg",
    imageAlt: {
      en: "Illustrative stock photo; not a photograph of an IRO activity",
      bn: "নমুনা স্টক ছবি; এটি IRO-র কার্যক্রমের ছবি নয়",
    },
    gallery: [
      {
        image: "/images/program-dawah-training.jpg",
        alt: {
          en: "Illustrative learning photo; replace with an approved IRO event photo",
          bn: "শিক্ষামূলক নমুনা ছবি; অনুমোদিত IRO ইভেন্টের ছবি দিয়ে বদলাতে হবে",
        },
      },
      {
        image: "/images/program-open-library.jpg",
        alt: {
          en: "Illustrative library photo; replace with an approved IRO event photo",
          bn: "লাইব্রেরির নমুনা ছবি; অনুমোদিত IRO ইভেন্টের ছবি দিয়ে বদলাতে হবে",
        },
      },
    ],
    schedule: { en: "Every Ramadan", bn: "প্রতি রমাদানে" },
    isPublished: true,
  },
  {
    id: "event-winter-clothing",
    slug: "winter-clothing-distribution",
    status: "ongoing",
    title: {
      en: "Winter Clothing Distribution",
      bn: "শীতবস্ত্র বিতরণ",
    },
    excerpt: {
      en: "Annual winter support delivered directly to families in need.",
      bn: "প্রতি শীতে অভাবী পরিবারের কাছে সরাসরি সহায়তা পৌঁছে দেওয়া হয়।",
    },
    content: {
      en: "Each winter, IRO distributes blankets and winter clothing to families in need. The team uses a preselected list and delivers the items directly to households. Dates and locations for the next distribution are not yet announced.",
      bn: "প্রতি শীতে IRO অভাবী পরিবারের মাঝে কম্বল ও শীতবস্ত্র বিতরণ করে। আগে থেকে তৈরি তালিকা অনুযায়ী পরিবারগুলোকে বাছাই করে সরাসরি তাদের কাছে সহায়তা পৌঁছে দেওয়া হয়। পরবর্তী বিতরণের তারিখ ও স্থান এখনো ঘোষণা করা হয়নি।",
    },
    image: "/images/program-social-service.jpg",
    imageAlt: {
      en: "Illustrative stock photo; not a photograph of an IRO activity",
      bn: "নমুনা স্টক ছবি; এটি IRO-র কার্যক্রমের ছবি নয়",
    },
    gallery: [
      {
        image: "/images/placeholder-landscape.svg",
        alt: {
          en: "Illustrative placeholder; replace with an approved IRO distribution photo",
          bn: "অস্থায়ী নমুনা ছবি; অনুমোদিত IRO বিতরণ কার্যক্রমের ছবি দিয়ে বদলাতে হবে",
        },
      },
      {
        image: "/images/program-education-talent.jpg",
        alt: {
          en: "Illustrative classroom photo; replace with an approved IRO event photo",
          bn: "শ্রেণিকক্ষের নমুনা ছবি; অনুমোদিত IRO ইভেন্টের ছবি দিয়ে বদলাতে হবে",
        },
      },
    ],
    schedule: { en: "Every winter", bn: "প্রতি শীতে" },
    isPublished: true,
  },
  {
    id: "event-tree-planting",
    slug: "tree-planting-program",
    status: "ongoing",
    title: { en: "Tree Planting Program", bn: "বৃক্ষরোপণ কর্মসূচি" },
    excerpt: {
      en: "Seasonal planting of timber, fruit and medicinal trees.",
      bn: "মৌসুমি বনজ, ফলজ ও ঔষধি গাছ রোপণের উদ্যোগ।",
    },
    content: {
      en: "IRO organizes tree planting during the monsoon, with timber, fruit and medicinal varieties. Plans include extending planting to roadsides, mosques, markets, homes and public offices. Confirmed event dates and locations are not yet available.",
      bn: "IRO বর্ষাকালে বনজ, ফলজ ও ঔষধি গাছ রোপণের কর্মসূচি পরিচালনা করে। রাস্তার ধারে, মসজিদ, বাজার, বাড়ির আঙিনা ও সরকারি কার্যালয়ে কর্মসূচি বাড়ানোর পরিকল্পনা রয়েছে। নির্দিষ্ট তারিখ ও স্থান এখনো পাওয়া যায়নি।",
    },
    image: "/images/placeholder-landscape.svg",
    imageAlt: {
      en: "Illustrative landscape placeholder; not an IRO planting photo",
      bn: "প্রকৃতির অস্থায়ী নমুনা চিত্র; এটি IRO-র বৃক্ষরোপণের ছবি নয়",
    },
    gallery: [
      {
        image: "/images/program-social-service.jpg",
        alt: {
          en: "Illustrative community-service photo; replace with an approved IRO planting photo",
          bn: "সমাজসেবার নমুনা ছবি; অনুমোদিত IRO বৃক্ষরোপণের ছবি দিয়ে বদলাতে হবে",
        },
      },
      {
        image: "/images/program-education-talent.jpg",
        alt: {
          en: "Illustrative institution photo; replace with an approved IRO planting photo",
          bn: "শিক্ষাপ্রতিষ্ঠানের নমুনা ছবি; অনুমোদিত IRO বৃক্ষরোপণের ছবি দিয়ে বদলাতে হবে",
        },
      },
    ],
    schedule: { en: "Every monsoon", bn: "প্রতি বর্ষায়" },
    isPublished: true,
  },
  {
    id: "event-knowledge-competition",
    slug: "islamic-knowledge-competition",
    status: "ongoing",
    title: {
      en: "Islamic Knowledge Competition",
      bn: "ইসলামি জ্ঞান প্রতিযোগিতা",
    },
    excerpt: {
      en: "A student competition encouraging reading and essential Islamic knowledge.",
      bn: "পড়ার অভ্যাস ও প্রয়োজনীয় ইসলামি জ্ঞান চর্চায় শিক্ষার্থীদের প্রতিযোগিতা।",
    },
    content: {
      en: "IRO's knowledge competitions encourage students to read, take part in a healthy challenge and learn essential Islamic knowledge. Contemporary topics are included alongside Islamic learning. The next date and participating institutions are to be confirmed.",
      bn: "IRO-র জ্ঞান প্রতিযোগিতা শিক্ষার্থীদের পড়ার অভ্যাস, ইতিবাচক প্রতিযোগিতা এবং প্রয়োজনীয় ইসলামি জ্ঞান অর্জনে উৎসাহিত করে। ইসলামি শিক্ষার পাশাপাশি সমসাময়িক বিষয়ও এতে যুক্ত থাকে। পরবর্তী আয়োজনের তারিখ ও অংশগ্রহণকারী প্রতিষ্ঠান এখনো নিশ্চিত নয়।",
    },
    image: "/images/program-education-talent.jpg",
    imageAlt: {
      en: "Illustrative stock photo; not a photograph of an IRO activity",
      bn: "নমুনা স্টক ছবি; এটি IRO-র কার্যক্রমের ছবি নয়",
    },
    gallery: [
      {
        image: "/images/program-quran-education.jpg",
        alt: {
          en: "Illustrative classroom photo; replace with an approved IRO event photo",
          bn: "শ্রেণিকক্ষের নমুনা ছবি; অনুমোদিত IRO ইভেন্টের ছবি দিয়ে বদলাতে হবে",
        },
      },
      {
        image: "/images/program-dawah-training.jpg",
        alt: {
          en: "Illustrative learning photo; replace with an approved IRO event photo",
          bn: "শিক্ষামূলক নমুনা ছবি; অনুমোদিত IRO ইভেন্টের ছবি দিয়ে বদলাতে হবে",
        },
      },
    ],
    schedule: { en: "Schedule to be announced", bn: "সময়সূচি পরে জানানো হবে" },
    isPublished: true,
  },
];
