export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "post-election-workforce-development",
    title: "Post-Election Workforce Development: Trends and Expectations for the Future",
    excerpt: "As the dust settles after another election cycle, workforce development emerges as a critical area of focus for policymakers and business leaders alike.",
    date: "2024-11-15",
    category: "Workforce",
  },
  {
    slug: "transportation-and-career-access",
    title: "Transportation and Career Access: Breaking Barriers for Workers",
    excerpt: "Reliable transportation is critical for career access, yet it remains a significant barrier for many in underserved communities.",
    date: "2024-10-28",
    category: "Transportation",
  },
  {
    slug: "housing-shortage-minority-homeownership",
    title: "Housing Shortage and Rent Increases: How They Impact Minority Homeownership",
    excerpt: "As rent prices continue to rise, the dream of homeownership is slipping away for many, especially in minority communities.",
    date: "2024-10-15",
    category: "Housing",
  },
  {
    slug: "sustainable-nonprofit-models",
    title: "The Need for Sustainable Non-Profit Models: Why Longevity Matters",
    excerpt: "Non-profit organizations play a crucial role in addressing social, economic, and environmental issues. However, many face sustainability challenges.",
    date: "2024-09-30",
    category: "Non-Profit",
  },
  {
    slug: "college-vs-skilled-trades",
    title: "College vs. Skilled Trades: Which Path Is Right for You?",
    excerpt: "In today's evolving economy, the debate between attending college or entering a skilled trade is more relevant than ever.",
    date: "2024-09-15",
    category: "Education",
  },
  {
    slug: "worker-shortage-skills-gap",
    title: "Worker Shortage and the Skills Gap: What's Really Going On",
    excerpt: "The workforce is facing an unprecedented shortage, particularly in skilled trades, exacerbated by an aging workforce.",
    date: "2024-09-01",
    category: "Workforce",
  },
];
