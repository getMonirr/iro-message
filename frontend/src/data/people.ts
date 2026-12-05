import type { Person } from "@/types/content";

// PLACEHOLDER people. Replace names, roles and photos with real ones.
export const people: Person[] = [1, 2, 3, 4].map((n) => ({
  id: `person-${n}`,
  name: `Name Surname ${n}`,
  role: { en: "Role / Title", bn: "পদবি" },
  photo: "/images/placeholder-portrait.svg",
  email: "name@example.org",
  social: [
    { platform: "facebook", url: "https://facebook.com/" },
    { platform: "x", url: "https://x.com/" },
  ],
}));
