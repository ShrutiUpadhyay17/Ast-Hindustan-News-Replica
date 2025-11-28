export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  imageUrl?: string;
  category: string;
  publishedAt: string;
  author: string;
  source?: string;
}

const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    title: "Industrial Pollution Threatens River Ecosystem",
    summary: "Toxic waste and runoff from nearby factories are contaminating the river, raising major environmental and public health concerns.",
    content: "Factories along the riverbank have been releasing untreated industrial waste into the water, causing severe pollution and endangering local ecosystems. The frozen surface of the river shows visible patches of contaminated ice, while smoke from nearby chimneys adds to the environmental strain. Environmental groups report rising levels of heavy metals and chemicals in the water, posing risks to aquatic life and communities dependent on the river. Authorities are being urged to enforce stricter regulations and take immediate action to prevent further damage.",
    imageUrl: "/waterpollution.jpg",
    category: "World",
    publishedAt: "2025-11-25T10:00:00Z",
    author: "Sarah Jenkins",
    source: "Global News Wire"
  },
  {
    id: "2",
    title: "Leading Tech Firm Introduces a Revolutionary AI Assistant",
    summary: "A major technology firm has introduced a new AI assistant designed for advanced reasoning and creative tasks.",
    content: "During a highly awaited launch event, TechCorp unveiled 'Nexus', its newest artificial intelligence system. Nexus is expected to transform user interactions with technology, offering features such as sophisticated coding help, creative content generation, and instant language translation. Industry specialists describe it as a major step forward in generative AI innovation. The company aims to bring Nexus to all of its consumer devices by next year",
    imageUrl: "/aitech2.jpg",
    category: "Technology",
    publishedAt: "2025-11-26T09:30:00Z",
    author: "David Chen",
    source: "TechDaily"
  },
  {
    id: "3",
    title: "Local Team Clinches Championship in an Exciting Final",
    summary: "The city's fan-favorite underdog team claimed a milestone win in the national championship last night.",
    content: "In a spectacular finale, the City Hawks triumphed over the reigning champions, the Titans, in an intensely close match. The game pushed into overtime, and the Hawks secured victory with a last-second score. Supporters poured into the streets to celebrate, marking the team’s first national championship in more than twenty years. The coach applauded the players for their determination and hard work throughout the season.",
    imageUrl: "/local3.jpg",
    category: "Sports",
    publishedAt: "2025-11-24T20:15:00Z",
    author: "Mike Ross",
    source: "Sports Central"
  },
  {
    id: "4",
    title: "Record Highs in Stock Markets Driven by Positive Economic Outlook",
    summary: "Global stock markets surged to new record highs today, boosted by strong economic indicators.",
    content: "Markets saw a significant rally as major global indices reached all-time highs. The upswing comes on the heels of stronger-than-expected employment data and declining inflation rates. Analysts say the bullish momentum may extend into the next quarter, though some warn of possible corrections ahead. Tech and energy stocks were among the top performers, posting impressive gains.",
    imageUrl: "/stock1.jpg",
    category: "Business",
    publishedAt: "2025-11-26T14:00:00Z",
    author: "Jennifer Wu",
    source: "Financial Times"
  },
  {
    id: "5",
    title: "Mars Rover Captures and Transmits Stunning Panoramic View",
    summary: "NASA’s newest rover has delivered a stunning high-resolution panoramic view of the Martian terrain.",
    content: "NASA’s 'Explorer' rover, which touched down on Mars just last week, has transmitted its first high-definition panoramic image. The breathtaking view showcases an expansive, rocky landscape with distant mountain formations, offering scientists valuable insights into Martian geology. ‘This is the most detailed look at Mars to date,’ stated the mission lead. With imaging complete, the rover now begins its mission to search for evidence of ancient microbial life.",
    imageUrl: "/rsv1.jpg",
    category: "Science",
    publishedAt: "2025-11-23T11:45:00Z",
    author: "Dr. Alan Grant",
    source: "Space Today"
  },
  {
    id: "6",
    title: "Groundbreaking Study Connects Diet Habits to Longer Lifespan",
    summary: "A long-term study has revealed key dietary habits that can substantially extend life expectancy.",
    content: "Researchers tracking more than 100,000 individuals over a span of 30 years have discovered a strong link between plant-rich diets and longer lifespans. The findings indicate that cutting down on processed meats while increasing the consumption of whole grains, nuts, and vegetables could add up to a decade to one’s life. Nutrition experts are calling this study one of the most convincing demonstrations of the profound impact diet has on overall health.",
    imageUrl: "/food1.jpg",
    category: "Health",
    publishedAt: "2025-11-25T08:00:00Z",
    author: "Lisa Ray",
    source: "Health Weekly"
  },
  {
    id: "7",
    title: "Government Unveils New Infrastructure Development Plan",
    summary: "The government has introduced a major infrastructure plan to upgrade transportation networks and modernize the power grid.",
    content: "The administration has unveiled a sweeping $1 trillion infrastructure proposal focused on repairing aging bridges, expanding public transportation, and strengthening the national energy grid. The plan also allocates substantial funding to bring high-speed internet access to underserved rural regions. ‘This is a once-in-a-generation investment in our nation’s future,’ the President said during the announcement. The bill is expected to be taken up for a vote in Parliament next month.",
    imageUrl: "/info1.jpg",
    category: "Politics",
    publishedAt: "2025-11-22T15:30:00Z",
    author: "Robert Stone",
    source: "Capital News"
  },
  {
    id: "8",
    title: "New Hit Movie Sets New Box Office Benchmarks",
    summary: "The newest superhero blockbuster has smashed opening weekend records, earning over $300 million worldwide.",
    content: "Moviegoers rushed to cinemas to watch The Guardian, the latest chapter in the hit superhero franchise. The film has broken the all-time opening weekend record, overtaking several major releases. Critics have applauded its impressive visual effects, strong character arcs, and emotional storytelling. Following its massive success, the studio has already confirmed that a sequel is in development.",
    imageUrl: "/movies.jpg",
    category: "Entertainment",
    publishedAt: "2025-11-24T12:00:00Z",
    author: "Emily Blunt",
    source: "CinemaScope"
  },
  {
    id: "9",
    title: "EV Sales Surpass Traditional Car Purchases for the First Time",
    summary: "Electric vehicles have officially overtaken traditional fuel-powered cars in sales for the first time in a major market.",
    content: "Marking a significant turning point, EV sales have exceeded those of internal combustion engine cars in the Nordic region this quarter. Analysts credit this shift to generous government incentives, rapidly expanding charging networks, and an increase in budget-friendly electric models. Experts predict that this momentum will soon extend across wider regions of Europe and eventually North America.",
    imageUrl: "/ev1.jpg",
    category: "Technology",
    publishedAt: "2025-11-26T11:00:00Z",
    author: "Elon T.",
    source: "AutoTech"
  },
  {
    id: "10",
    title: "India vs Australia – World Cup Match Preview",
    summary: "Excitement rises as India and Australia gear up for a high-stakes World Cup semi-final showdown.",
    content: "Cricket fans worldwide are eagerly awaiting the blockbuster semi-final between India and Australia. Both teams have dominated the tournament so far, setting the stage for a thrilling contest. With top performers from each side in exceptional form, expectations are high for a gripping, high-scoring battle. The much-anticipated match will take place at the legendary Melbourne Cricket Ground.",
    imageUrl: "/icc2.jpg",
    category: "Sports",
    publishedAt: "2025-11-25T16:00:00Z",
    author: "Ravi Shastri",
    source: "CricInfo"
  },
  {
    id: "11",
    title: "Newly Identified Orchid Species Found Deep in the Rainforest",
    summary: "Researchers have discovered a rare new orchid species hidden deep within the Amazon rainforest.",
    content: "During an expedition into a remote part of the Amazon, botanists uncovered a previously undocumented orchid species. The newly named 'Orchidea Amazonica' is distinguished by its striking purple petals and a distinct natural fragrance. This discovery underscores the Amazon’s unmatched biodiversity and reinforces the ongoing need for strong conservation measures to protect its fragile ecosystems.",
    imageUrl: "/leaf2.jpg",
    category: "Environment",
    publishedAt: "2025-11-23T09:00:00Z",
    author: "Dr. Rose Petal",
    source: "Nature Journal"
  },
  {
    id: "12",
    title: "Inflation Falls to Lowest Level in Two Years",
    summary: "Inflation has eased significantly, reaching its lowest point in two years as consumer prices stabilize.",
    content: "According to the latest economic data, inflation has fallen to 2.5%, marking the lowest level seen in more than two years. The decline is largely due to reduced energy prices and steady food costs. In light of these encouraging developments, the Central Bank has indicated it may halt future interest rate increases.",
    imageUrl: "/inflation1.jpg",
    category: "Business",
    publishedAt: "2025-11-26T10:30:00Z",
    author: "Alan Greenspan",
    source: "Economy Watch"
  }
];

export async function getArticles(category?: string, query?: string): Promise<Article[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  let filtered = [...MOCK_ARTICLES];

  if (category) {
    const cat = category.toLowerCase();
    if (cat === "top") {
      // Return all or a subset for "top"
      return filtered;
    }

    // Handle mapping if necessary, or just direct match
    // Our mock data uses capitalized categories, let's match loosely
    filtered = filtered.filter(a =>
      a.category.toLowerCase() === cat ||
      (cat === "politics" && a.category === "Politics") || // Example mapping if needed
      (cat === "nation" && a.category === "Politics") // Map Nation to Politics
    );
  }

  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q)
    );
  }

  return filtered;
}

export async function getArticleById(id: string): Promise<Article | null> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return MOCK_ARTICLES.find(a => a.id === id) || null;
}

export async function getTrendingArticles(): Promise<Article[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  // Return first 5 as trending
  return MOCK_ARTICLES.slice(0, 5);
}
