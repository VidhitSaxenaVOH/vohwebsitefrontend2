// Types for News Detail Data
export interface NewsDetailData {
  title: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  contentBlocks: { type: string; content: string }[];
  relatedNews: { title: string; image: string; category: string; slug: string }[];
  alsoRead: { title: string; image: string; category: string }[];
  promotionBanner: { image: string; alt: string; link: string };
}

// 👉 Mock API for now — replace with real API integration later
export async function getNewsDetail(category: string, slug: string): Promise<NewsDetailData> {
  // TODO: Replace with actual API call
  // Example: const response = await fetch(`/api/news/${category}/${slug}`);
  // return response.json();
  
  return {
    title: "Sova Launches Probiotic Deficiency Test to Advance Gut Health",
    date: "23 Oct, 2025 | 5:07 PM",
    category: "Precision Medicine",
    tags: ["Bold Voices", "Dr. Shuchin Bajaj", "Ujala Cygnus Healthcare"],
    image: "/sample-news-main.jpg",
    contentBlocks: [
      {
        type: "text",
        content: `<p>Sova, India's first precision health-tech startup, has announced the launch of its latest product - the Probiotics Deficiency Test (PDT), another first-of-its-kind test designed by the platform to help individuals identify missing or imbalanced probiotic strains in their gut microbiome.</p>`
      },
      {
        type: "text",
        content: `<p>With gut health increasingly recognized as the foundation of longevity, Sova's Probiotics Deficiency Test goes beyond generic wellness tools to deliver personalized data-backed insights into long-term health. By analysing the diversity and balance of 31 key probiotic strains, it helps individuals understand their unique gut profile, enabling informed decisions that support digestion, immunity, metabolism, and cognitive resilience, all crucial for healthy ageing and extended vitality.</p>`
      },
      {
        type: "text",
        content: `<p>Over a year ago, Sova introduced its advanced Gut Microbiome Test (GI Map Test). Building on that success, the PDT is a more affordable version designed to help people kickstart their longevity journey without being overwhelmed by detailed data. Priced at just INR 2,999 and inclusive of a 30-minute gut expert consultation, this in-home makes it India's most accessible, science-backed gut diagnostic - helping users take early action before symptoms begin to affect daily life.</p>`
      },
      {
        type: "text",
        content: `<p>Through a simple at-home sample collection process, users can send their samples to Sova's advanced laboratory and receive a comprehensive report highlighting probiotic deficiencies along with personalized recommendations for diet, lifestyle, and supplements. Backed by research from over 35,000 microbiome samples, the test reflects Sova's mission to make precision gut health accessible, actionable, and science-led.</p>`
      },
      {
        type: "text",
        content: `<p>Max Kushnir, Co-founder & Chief Scientific Officer, Sova, also commented, "The Probiotics Deficiency Test leverages years of microbiome research and data to provide actionable insights. It moves gut care from guesswork to precision - helping users pinpoint deficiencies and restore balance based on real science. Our vision is to make personalised health not a privilege, but a daily practice - simple, accessible, and backed by data."</p>`
      },
      {
        type: "text",
        content: `<p>Speaking on the launch, Tanveer Singh, Co-founder & CEO, Sova, said, "At Sova, we believe longevity begins in the gut. Every product we build stems from years of research and our commitment to make precision wellness accessible to everyone. The Probiotics Deficiency Test is a reflection of that journey - a simple, science-backed tool that introduces people to their gut health without overwhelming them with data or cost. It's another step in helping individuals take control of their well-being, one insight at a time."</p>`
      },
      {
        type: "text",
        content: `<p>The Probiotic Deficiency test expands Sova's growing ecosystem that seamlessly integrates diagnostics, expert consultations, and precision nutrition to support long-term health goals.</p>`
      },
    ],
    relatedNews: [
      { 
        title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2%", 
        image: "/rel1.jpg",
        category: "Precision Medicine",
        slug: "apollo-experts-stanford-2025"
      },
      { 
        title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2%", 
        image: "/rel2.jpg",
        category: "Precision Medicine",
        slug: "apollo-experts-stanford-2025-2"
      },
      { 
        title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2%", 
        image: "/rel3.jpg",
        category: "Precision Medicine",
        slug: "apollo-experts-stanford-2025-3"
      },
      { 
        title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2%", 
        image: "/rel4.jpg",
        category: "Precision Medicine",
        slug: "apollo-experts-stanford-2025-4"
      },
      { 
        title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2%", 
        image: "/rel5.jpg",
        category: "Precision Medicine",
        slug: "apollo-experts-stanford-2025-5"
      },
      { 
        title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2%", 
        image: "/rel6.jpg",
        category: "Precision Medicine",
        slug: "apollo-experts-stanford-2025-6"
      },
    ],
    alsoRead: [
      { 
        title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2%", 
        image: "/r1.jpg",
        category: "Precision Medicine"
      },
      { 
        title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2%", 
        image: "/r2.jpg",
        category: "Precision Medicine"
      },
      { 
        title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2%", 
        image: "/r3.jpg",
        category: "Precision Medicine"
      },
      { 
        title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2%", 
        image: "/r4.jpg",
        category: "Precision Medicine"
      },
    ],
    promotionBanner: {
      image: "/banner-diagnostics.jpg",
      alt: "Diagnostics Innovations & Excellence Awards 2026",
      link: "/events/diagnostics-awards-2026"
    }
  };
}

// Function to get related news
export async function getRelatedNews(category: string, excludeSlug: string) {
  // TODO: Replace with actual API call
  const allNews = await getNewsDetail(category, excludeSlug);
  return allNews.relatedNews;
}

// Function to get also read news
export async function getAlsoReadNews(category: string) {
  // TODO: Replace with actual API call
  const data = await getNewsDetail(category, '');
  return data.alsoRead;
}