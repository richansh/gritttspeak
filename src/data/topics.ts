export type Genre = {
  id: string;
  label: string;
  icon: string;
};

export const GENRES: Genre[] = [
  { id: "general", label: "General", icon: "✦" },
  { id: "finance", label: "Personal Finance", icon: "💰" },
  { id: "entrepreneurship", label: "Entrepreneurship", icon: "🚀" },
  { id: "startups", label: "Startups", icon: "🌱" },
  { id: "tech", label: "Tech / AI", icon: "🤖" },
  { id: "fitness", label: "Fitness", icon: "💪" },
  { id: "nutrition", label: "Nutrition", icon: "🥗" },
  { id: "productivity", label: "Productivity", icon: "⚡" },
  { id: "history", label: "History", icon: "📜" },
  { id: "geography", label: "Geography", icon: "⛰️" },
  { id: "literature", label: "Literature", icon: "📚" },
  { id: "psychology", label: "Psychology", icon: "🧠" },
  { id: "economics", label: "Economics", icon: "📈" },
  { id: "philosophy", label: "Philosophy", icon: "🏛️" },
  { id: "marketing", label: "Marketing", icon: "🎯" },
];

export type Topic = {
  id: string;
  title: string;
  genre: string;
  /** Short kind-of-idea label shown above the topic name. */
  nature: string;
  blurb: string;
  keywords: string[];
};

const FALLBACK_GENRE: Genre = { id: "general", label: "General", icon: "✦" };

export function genreOf(id: string): Genre {
  return GENRES.find((g) => g.id === id) ?? FALLBACK_GENRE;
}

export const TOPICS: Topic[] = [
  // Psychology
  {
    id: "affective-forecasting",
    title: "Affective Forecasting & the Impact Bias",
    genre: "psychology",
    nature: "Cognitive bias",
    blurb: "We overestimate how long and how intensely future events will affect our happiness.",
    keywords: ["gilbert", "wilson", "impact bias", "prediction", "happiness"],
  },
  {
    id: "hedonic-treadmill",
    title: "The Hedonic Treadmill",
    genre: "psychology",
    nature: "Empirical observation",
    blurb: "Happiness drifts back to a baseline after gains and losses alike.",
    keywords: ["adaptation", "set point", "brickman", "lottery winners"],
  },
  {
    id: "cognitive-dissonance",
    title: "Cognitive Dissonance",
    genre: "psychology",
    nature: "Theory",
    blurb: "Holding conflicting beliefs creates discomfort we resolve by changing the belief, not the act.",
    keywords: ["festinger", "justification", "attitude change"],
  },
  {
    id: "dunning-kruger",
    title: "The Dunning-Kruger Effect",
    genre: "psychology",
    nature: "Cognitive bias",
    blurb: "Low competence often comes with inflated confidence, because judging skill needs skill.",
    keywords: ["metacognition", "overconfidence", "expertise"],
  },
  {
    id: "spacing-effect",
    title: "The Spacing Effect",
    genre: "psychology",
    nature: "Scientific observation",
    blurb: "Distributed practice beats massed practice for long-term retention.",
    keywords: ["ebbinghaus", "memory", "retrieval", "learning"],
  },

  // Economics
  {
    id: "simpsons-paradox",
    title: "Simpson's Paradox",
    genre: "economics",
    nature: "Statistical paradox",
    blurb: "A trend in every subgroup can reverse when the groups are pooled.",
    keywords: ["statistics", "confounding", "aggregation", "berkeley admissions"],
  },
  {
    id: "goodharts-law",
    title: "Goodhart's Law",
    genre: "economics",
    nature: "Mental model",
    blurb: "When a measure becomes a target, it stops being a good measure.",
    keywords: ["metrics", "incentives", "kpi", "gaming"],
  },
  {
    id: "cobra-effect",
    title: "The Cobra Effect",
    genre: "economics",
    nature: "Perverse incentive",
    blurb: "A well-meant reward can produce exactly the behaviour it was meant to remove.",
    keywords: ["incentives", "policy", "unintended consequences"],
  },
  {
    id: "tragedy-of-the-commons",
    title: "Tragedy of the Commons",
    genre: "economics",
    nature: "Theory",
    blurb: "Individually rational use of a shared resource can destroy it for everyone.",
    keywords: ["hardin", "ostrom", "public goods", "overfishing"],
  },
  {
    id: "baumol-cost-disease",
    title: "Baumol's Cost Disease",
    genre: "economics",
    nature: "Economic theory",
    blurb: "Wages rise in low-productivity sectors like teaching because of productivity elsewhere.",
    keywords: ["baumol", "services", "healthcare", "education costs"],
  },

  // Philosophy
  {
    id: "lindy-effect",
    title: "The Lindy Effect",
    genre: "philosophy",
    nature: "Mental model",
    blurb: "For non-perishable things, life expectancy grows with age already survived.",
    keywords: ["taleb", "survival", "time", "antifragile"],
  },
  {
    id: "ship-of-theseus",
    title: "The Ship of Theseus",
    genre: "philosophy",
    nature: "Thought experiment",
    blurb: "If every part is replaced, is it still the same thing?",
    keywords: ["identity", "persistence", "plutarch", "metaphysics"],
  },
  {
    id: "pascals-wager",
    title: "Pascal's Wager",
    genre: "philosophy",
    nature: "Decision argument",
    blurb: "Reasoning about belief through expected payoffs under deep uncertainty.",
    keywords: ["pascal", "decision theory", "infinite utility"],
  },
  {
    id: "paradox-of-tolerance",
    title: "Popper's Paradox of Tolerance",
    genre: "philosophy",
    nature: "Paradox",
    blurb: "Unlimited tolerance can hand victory to the intolerant.",
    keywords: ["popper", "open society", "free speech"],
  },

  // Marketing
  {
    id: "positioning-theory",
    title: "Positioning Theory",
    genre: "marketing",
    nature: "Theory",
    blurb: "Brands compete for a single simple slot in the customer's mind, not for features.",
    keywords: ["ries", "trout", "brand", "differentiation"],
  },
  {
    id: "decoy-effect",
    title: "The Decoy Effect",
    genre: "marketing",
    nature: "Choice bias",
    blurb: "Adding an inferior third option shifts preference between the original two.",
    keywords: ["asymmetric dominance", "pricing", "menus", "huber"],
  },
  {
    id: "mere-exposure",
    title: "The Mere-Exposure Effect",
    genre: "marketing",
    nature: "Scientific observation",
    blurb: "Repeated exposure alone increases liking, with no argument required.",
    keywords: ["zajonc", "familiarity", "advertising frequency"],
  },
  {
    id: "social-proof",
    title: "Social Proof",
    genre: "marketing",
    nature: "Theory",
    blurb: "Under uncertainty, people treat others' behaviour as evidence about what is correct.",
    keywords: ["cialdini", "conformity", "reviews", "herding"],
  },

  // Tech / AI
  {
    id: "moravecs-paradox",
    title: "Moravec's Paradox",
    genre: "tech",
    nature: "Paradox",
    blurb: "Reasoning is easy for machines; perception and movement are hard.",
    keywords: ["moravec", "robotics", "ai", "embodiment"],
  },
  {
    id: "amaras-law",
    title: "Amara's Law",
    genre: "tech",
    nature: "Mental model",
    blurb: "We overestimate technology in the short run and underestimate it in the long run.",
    keywords: ["hype cycle", "forecasting", "adoption"],
  },
  {
    id: "paperclip-maximizer",
    title: "The Paperclip Maximizer",
    genre: "tech",
    nature: "Thought experiment",
    blurb: "A harmless goal pursued without limit becomes an existential problem.",
    keywords: ["bostrom", "alignment", "instrumental convergence"],
  },
  {
    id: "jevons-paradox",
    title: "Jevons Paradox",
    genre: "tech",
    nature: "Paradox",
    blurb: "Efficiency gains can raise total consumption instead of lowering it.",
    keywords: ["rebound effect", "energy", "compute", "efficiency"],
  },

  // Personal finance
  {
    id: "sequence-of-returns",
    title: "Sequence of Returns Risk",
    genre: "finance",
    nature: "Risk concept",
    blurb: "The order of good and bad years, not just the average, decides whether savings last.",
    keywords: ["retirement", "withdrawal rate", "volatility drag"],
  },
  {
    id: "loss-aversion-investing",
    title: "Loss Aversion & the Disposition Effect",
    genre: "finance",
    nature: "Behavioural finance",
    blurb: "Investors sell winners too early and hold losers far too long.",
    keywords: ["kahneman", "prospect theory", "shefrin", "statman"],
  },

  // Startups / entrepreneurship
  {
    id: "blitzscaling",
    title: "Blitzscaling",
    genre: "startups",
    nature: "Strategy model",
    blurb: "Deliberately prioritising speed over efficiency in winner-take-most markets.",
    keywords: ["hoffman", "network effects", "growth", "scaling"],
  },
  {
    id: "innovators-dilemma",
    title: "The Innovator's Dilemma",
    genre: "startups",
    nature: "Theory",
    blurb: "Rational attention to best customers is what makes incumbents lose to cheap entrants.",
    keywords: ["christensen", "disruption", "incumbents"],
  },
  {
    id: "founder-market-fit",
    title: "Founder-Market Fit",
    genre: "entrepreneurship",
    nature: "Mental model",
    blurb: "Why the match between founder and market predicts more than the idea does.",
    keywords: ["yc", "unfair advantage", "domain expertise"],
  },
  {
    id: "effectuation",
    title: "Effectuation Theory",
    genre: "entrepreneurship",
    nature: "Theory",
    blurb: "Expert entrepreneurs start from means at hand and affordable loss, not from goals.",
    keywords: ["sarasvathy", "bird in hand", "decision making"],
  },

  // Productivity
  {
    id: "parkinsons-law",
    title: "Parkinson's Law",
    genre: "productivity",
    nature: "Mental model",
    blurb: "Work expands to fill the time available for its completion.",
    keywords: ["parkinson", "deadlines", "scope"],
  },
  {
    id: "zeigarnik-effect",
    title: "The Zeigarnik Effect",
    genre: "productivity",
    nature: "Scientific observation",
    blurb: "Unfinished tasks stay active in memory and keep pulling attention.",
    keywords: ["zeigarnik", "open loops", "attention residue"],
  },
  {
    id: "planning-fallacy",
    title: "The Planning Fallacy",
    genre: "productivity",
    nature: "Cognitive bias",
    blurb: "Plans systematically underestimate time and cost, even with past evidence available.",
    keywords: ["kahneman", "tversky", "reference class forecasting"],
  },

  // Fitness / nutrition
  {
    id: "supercompensation",
    title: "Supercompensation & Progressive Overload",
    genre: "fitness",
    nature: "Physiological theory",
    blurb: "Adaptation happens in recovery, not in the training session itself.",
    keywords: ["selye", "training load", "periodisation"],
  },
  {
    id: "constrained-total-energy",
    title: "The Constrained Total Energy Expenditure Model",
    genre: "fitness",
    nature: "Scientific observation",
    blurb: "More exercise does not linearly increase daily calories burned.",
    keywords: ["pontzer", "hadza", "metabolism", "compensation"],
  },
  {
    id: "protein-leverage",
    title: "The Protein Leverage Hypothesis",
    genre: "nutrition",
    nature: "Hypothesis",
    blurb: "We keep eating until a protein target is met, which drives overall calorie intake.",
    keywords: ["simpson", "raubenheimer", "appetite", "diet"],
  },
  {
    id: "food-reward-hypothesis",
    title: "The Food Reward Hypothesis of Obesity",
    genre: "nutrition",
    nature: "Hypothesis",
    blurb: "Palatability and reward, not just calories, shape how much we eat.",
    keywords: ["hyperpalatable", "ultra-processed", "satiety"],
  },

  // History / geography / literature
  {
    id: "malthusian-trap",
    title: "The Malthusian Trap",
    genre: "history",
    nature: "Theory",
    blurb: "Before industrialisation, income gains were absorbed by population growth.",
    keywords: ["malthus", "clark", "pre-industrial", "living standards"],
  },
  {
    id: "great-divergence",
    title: "The Great Divergence",
    genre: "history",
    nature: "Historical debate",
    blurb: "Why parts of Europe pulled economically ahead of equally advanced Asian regions.",
    keywords: ["pomeranz", "industrial revolution", "institutions"],
  },
  {
    id: "resource-curse",
    title: "The Resource Curse",
    genre: "geography",
    nature: "Paradox",
    blurb: "Countries rich in natural resources often grow more slowly than resource-poor ones.",
    keywords: ["dutch disease", "sachs", "warner", "oil"],
  },
  {
    id: "geographic-determinism",
    title: "Geographic Determinism and Its Critics",
    genre: "geography",
    nature: "Contested theory",
    blurb: "How much of development is decided by climate, soil and coastline?",
    keywords: ["diamond", "institutions", "acemoglu", "latitude"],
  },
  {
    id: "death-of-the-author",
    title: "The Death of the Author",
    genre: "literature",
    nature: "Critical theory",
    blurb: "Meaning is produced by readers, not sealed in the writer's intent.",
    keywords: ["barthes", "foucault", "interpretation"],
  },
  {
    id: "heros-journey",
    title: "The Hero's Journey as a Universal Pattern",
    genre: "literature",
    nature: "Structural theory",
    blurb: "Is the monomyth a real universal, or a pattern we impose after the fact?",
    keywords: ["campbell", "monomyth", "narratology"],
  },

  // General
  {
    id: "survivorship-bias",
    title: "Survivorship Bias",
    genre: "general",
    nature: "Cognitive bias",
    blurb: "We study the winners that remain and mistake their traits for causes.",
    keywords: ["wald", "abraham wald", "missing data", "advice"],
  },
  {
    id: "chestertons-fence",
    title: "Chesterton's Fence",
    genre: "general",
    nature: "Mental model",
    blurb: "Understand why a rule exists before you remove it.",
    keywords: ["reform", "second-order thinking", "tradition"],
  },
  {
    id: "streetlight-effect",
    title: "The Streetlight Effect",
    genre: "general",
    nature: "Research bias",
    blurb: "We study what is easy to measure rather than what matters most.",
    keywords: ["measurement", "data availability", "methodology"],
  },
];
