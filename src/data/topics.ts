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
  question: string;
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
    question: "What is affective forecasting, and why do we overestimate the impact of future events on our happiness?",
    keywords: ["gilbert", "wilson", "impact bias", "prediction", "happiness"],
  },
  {
    id: "hedonic-treadmill",
    title: "The Hedonic Treadmill",
    genre: "psychology",
    nature: "Empirical observation",
    question: "What is the hedonic treadmill, and why does happiness often drift back toward a baseline?",
    keywords: ["adaptation", "set point", "brickman", "lottery winners"],
  },
  {
    id: "cognitive-dissonance",
    title: "Cognitive Dissonance",
    genre: "psychology",
    nature: "Theory",
    question: "What is cognitive dissonance, and how do people resolve the discomfort of conflicting beliefs?",
    keywords: ["festinger", "justification", "attitude change"],
  },
  {
    id: "dunning-kruger",
    title: "The Dunning-Kruger Effect",
    genre: "psychology",
    nature: "Cognitive bias",
    question: "What is the Dunning–Kruger effect, and why can limited skill make self-assessment difficult?",
    keywords: ["metacognition", "overconfidence", "expertise"],
  },
  {
    id: "spacing-effect",
    title: "The Spacing Effect",
    genre: "psychology",
    nature: "Scientific observation",
    question: "What is the spacing effect, and why does distributed practice improve long-term retention?",
    keywords: ["ebbinghaus", "memory", "retrieval", "learning"],
  },

  // Economics
  {
    id: "simpsons-paradox",
    title: "Simpson's Paradox",
    genre: "economics",
    nature: "Statistical paradox",
    question: "What is Simpson's paradox, and how can a trend reverse when separate groups are combined?",
    keywords: ["statistics", "confounding", "aggregation", "berkeley admissions"],
  },
  {
    id: "goodharts-law",
    title: "Goodhart's Law",
    genre: "economics",
    nature: "Mental model",
    question: "What is Goodhart's law, and why can a measure stop being useful once it becomes a target?",
    keywords: ["metrics", "incentives", "kpi", "gaming"],
  },
  {
    id: "cobra-effect",
    title: "The Cobra Effect",
    genre: "economics",
    nature: "Perverse incentive",
    question: "What is the Cobra Effect, and how can an incentive create the behaviour it was meant to prevent?",
    keywords: ["incentives", "policy", "unintended consequences"],
  },
  {
    id: "tragedy-of-the-commons",
    title: "Tragedy of the Commons",
    genre: "economics",
    nature: "Theory",
    question: "What is the tragedy of the commons, and why can rational individual choices damage a shared resource?",
    keywords: ["hardin", "ostrom", "public goods", "overfishing"],
  },
  {
    id: "baumol-cost-disease",
    title: "Baumol's Cost Disease",
    genre: "economics",
    nature: "Economic theory",
    question: "What is Baumol's cost disease, and why can services become more expensive without matching productivity gains?",
    keywords: ["baumol", "services", "healthcare", "education costs"],
  },

  // Philosophy
  {
    id: "lindy-effect",
    title: "The Lindy Effect",
    genre: "philosophy",
    nature: "Mental model",
    question: "What is the Lindy effect, and why can an idea's expected future life grow with the time it has already survived?",
    keywords: ["taleb", "survival", "time", "antifragile"],
  },
  {
    id: "ship-of-theseus",
    title: "The Ship of Theseus",
    genre: "philosophy",
    nature: "Thought experiment",
    question: "What is the Ship of Theseus, and what does it ask about identity when every part of an object is replaced?",
    keywords: ["identity", "persistence", "plutarch", "metaphysics"],
  },
  {
    id: "pascals-wager",
    title: "Pascal's Wager",
    genre: "philosophy",
    nature: "Decision argument",
    question: "What is Pascal's Wager, and how does it use expected payoffs to reason about belief under uncertainty?",
    keywords: ["pascal", "decision theory", "infinite utility"],
  },
  {
    id: "paradox-of-tolerance",
    title: "Popper's Paradox of Tolerance",
    genre: "philosophy",
    nature: "Paradox",
    question: "What is Popper's paradox of tolerance, and why might unlimited tolerance threaten a tolerant society?",
    keywords: ["popper", "open society", "free speech"],
  },

  // Marketing
  {
    id: "positioning-theory",
    title: "Positioning Theory",
    genre: "marketing",
    nature: "Theory",
    question: "What is positioning theory, and how do brands compete for a distinct place in a customer's mind?",
    keywords: ["ries", "trout", "brand", "differentiation"],
  },
  {
    id: "decoy-effect",
    title: "The Decoy Effect",
    genre: "marketing",
    nature: "Choice bias",
    question: "What is the decoy effect, and how can an inferior third option change which of two choices people prefer?",
    keywords: ["asymmetric dominance", "pricing", "menus", "huber"],
  },
  {
    id: "mere-exposure",
    title: "The Mere-Exposure Effect",
    genre: "marketing",
    nature: "Scientific observation",
    question: "What is the mere-exposure effect, and why can repeated contact increase liking without persuasion?",
    keywords: ["zajonc", "familiarity", "advertising frequency"],
  },
  {
    id: "social-proof",
    title: "Social Proof",
    genre: "marketing",
    nature: "Theory",
    question: "What is social proof, and why do people use others' behaviour as evidence when they are uncertain?",
    keywords: ["cialdini", "conformity", "reviews", "herding"],
  },

  // Tech / AI
  {
    id: "moravecs-paradox",
    title: "Moravec's Paradox",
    genre: "tech",
    nature: "Paradox",
    question: "What is Moravec's paradox, and why can advanced reasoning be easier for machines than perception and movement?",
    keywords: ["moravec", "robotics", "ai", "embodiment"],
  },
  {
    id: "amaras-law",
    title: "Amara's Law",
    genre: "tech",
    nature: "Mental model",
    question: "What is Amara's law, and why do people overestimate technology's short-term effects but underestimate its long-term effects?",
    keywords: ["hype cycle", "forecasting", "adoption"],
  },
  {
    id: "paperclip-maximizer",
    title: "The Paperclip Maximizer",
    genre: "tech",
    nature: "Thought experiment",
    question: "What is the paperclip maximizer thought experiment, and why can an apparently harmless goal become dangerous when optimized without limits?",
    keywords: ["bostrom", "alignment", "instrumental convergence"],
  },
  {
    id: "jevons-paradox",
    title: "Jevons Paradox",
    genre: "tech",
    nature: "Paradox",
    question: "What is Jevons paradox, and why can greater efficiency increase total resource consumption?",
    keywords: ["rebound effect", "energy", "compute", "efficiency"],
  },

  // Personal finance
  {
    id: "sequence-of-returns",
    title: "Sequence of Returns Risk",
    genre: "finance",
    nature: "Risk concept",
    question: "What is sequence-of-returns risk, and why can the order of investment returns determine whether retirement savings last?",
    keywords: ["retirement", "withdrawal rate", "volatility drag"],
  },
  {
    id: "loss-aversion-investing",
    title: "Loss Aversion & the Disposition Effect",
    genre: "finance",
    nature: "Behavioural finance",
    question: "What are loss aversion and the disposition effect, and why might investors sell winners too early while holding losers?",
    keywords: ["kahneman", "prospect theory", "shefrin", "statman"],
  },

  // Startups / entrepreneurship
  {
    id: "blitzscaling",
    title: "Blitzscaling",
    genre: "startups",
    nature: "Strategy model",
    question: "What is blitzscaling, and why would a company deliberately prioritize speed over efficiency?",
    keywords: ["hoffman", "network effects", "growth", "scaling"],
  },
  {
    id: "innovators-dilemma",
    title: "The Innovator's Dilemma",
    genre: "startups",
    nature: "Theory",
    question: "What is the innovator's dilemma, and how can serving the best existing customers make an incumbent vulnerable?",
    keywords: ["christensen", "disruption", "incumbents"],
  },
  {
    id: "founder-market-fit",
    title: "Founder-Market Fit",
    genre: "entrepreneurship",
    nature: "Mental model",
    question: "What is founder–market fit, and why can the match between a founder and a market matter more than the initial idea?",
    keywords: ["yc", "unfair advantage", "domain expertise"],
  },
  {
    id: "effectuation",
    title: "Effectuation Theory",
    genre: "entrepreneurship",
    nature: "Theory",
    question: "What is effectuation theory, and how do expert entrepreneurs act from available means and affordable loss?",
    keywords: ["sarasvathy", "bird in hand", "decision making"],
  },

  // Productivity
  {
    id: "parkinsons-law",
    title: "Parkinson's Law",
    genre: "productivity",
    nature: "Mental model",
    question: "What is Parkinson's law, and why does work tend to expand to fill the time available?",
    keywords: ["parkinson", "deadlines", "scope"],
  },
  {
    id: "zeigarnik-effect",
    title: "The Zeigarnik Effect",
    genre: "productivity",
    nature: "Scientific observation",
    question: "What is the Zeigarnik effect, and why do unfinished tasks remain active in memory?",
    keywords: ["zeigarnik", "open loops", "attention residue"],
  },
  {
    id: "planning-fallacy",
    title: "The Planning Fallacy",
    genre: "productivity",
    nature: "Cognitive bias",
    question: "What is the planning fallacy, and why do people underestimate the time and cost of their plans?",
    keywords: ["kahneman", "tversky", "reference class forecasting"],
  },

  // Fitness / nutrition
  {
    id: "supercompensation",
    title: "Supercompensation & Progressive Overload",
    genre: "fitness",
    nature: "Physiological theory",
    question: "What are supercompensation and progressive overload, and how does recovery drive training adaptation?",
    keywords: ["selye", "training load", "periodisation"],
  },
  {
    id: "constrained-total-energy",
    title: "The Constrained Total Energy Expenditure Model",
    genre: "fitness",
    nature: "Scientific observation",
    question: "What is the constrained total energy expenditure model, and why might extra exercise not linearly increase daily calories burned?",
    keywords: ["pontzer", "hadza", "metabolism", "compensation"],
  },
  {
    id: "protein-leverage",
    title: "The Protein Leverage Hypothesis",
    genre: "nutrition",
    nature: "Hypothesis",
    question: "What is the protein leverage hypothesis, and how might a protein target influence total food intake?",
    keywords: ["simpson", "raubenheimer", "appetite", "diet"],
  },
  {
    id: "food-reward-hypothesis",
    title: "The Food Reward Hypothesis of Obesity",
    genre: "nutrition",
    nature: "Hypothesis",
    question: "What is the food reward hypothesis of obesity, and how might palatability influence eating beyond calorie content?",
    keywords: ["hyperpalatable", "ultra-processed", "satiety"],
  },

  // History / geography / literature
  {
    id: "malthusian-trap",
    title: "The Malthusian Trap",
    genre: "history",
    nature: "Theory",
    question: "What is the Malthusian trap, and why were income gains historically absorbed by population growth?",
    keywords: ["malthus", "clark", "pre-industrial", "living standards"],
  },
  {
    id: "great-divergence",
    title: "The Great Divergence",
    genre: "history",
    nature: "Historical debate",
    question: "What is the Great Divergence, and why did parts of Europe pull economically ahead of comparable Asian regions?",
    keywords: ["pomeranz", "industrial revolution", "institutions"],
  },
  {
    id: "resource-curse",
    title: "The Resource Curse",
    genre: "geography",
    nature: "Paradox",
    question: "What is the resource curse, and why can countries rich in natural resources experience weaker development?",
    keywords: ["dutch disease", "sachs", "warner", "oil"],
  },
  {
    id: "geographic-determinism",
    title: "Geographic Determinism and Its Critics",
    genre: "geography",
    nature: "Contested theory",
    question: "What is geographic determinism, and what are the strongest criticisms of explaining development through geography alone?",
    keywords: ["diamond", "institutions", "acemoglu", "latitude"],
  },
  {
    id: "death-of-the-author",
    title: "The Death of the Author",
    genre: "literature",
    nature: "Critical theory",
    question: "What does the death of the author mean, and why might readers create meaning beyond a writer's intention?",
    keywords: ["barthes", "foucault", "interpretation"],
  },
  {
    id: "heros-journey",
    title: "The Hero's Journey as a Universal Pattern",
    genre: "literature",
    nature: "Structural theory",
    question: "What is the hero's journey, and is it a universal narrative pattern or a pattern imposed after the fact?",
    keywords: ["campbell", "monomyth", "narratology"],
  },

  // General
  {
    id: "survivorship-bias",
    title: "Survivorship Bias",
    genre: "general",
    nature: "Cognitive bias",
    question: "What is survivorship bias, and why can studying only the winners lead us to mistake traits for causes?",
    keywords: ["wald", "abraham wald", "missing data", "advice"],
  },
  {
    id: "chestertons-fence",
    title: "Chesterton's Fence",
    genre: "general",
    nature: "Mental model",
    question: "What is Chesterton's Fence, and why should we understand a rule before deciding to remove it?",
    keywords: ["reform", "second-order thinking", "tradition"],
  },
  {
    id: "streetlight-effect",
    title: "The Streetlight Effect",
    genre: "general",
    nature: "Research bias",
    question: "What is the streetlight effect, and why do people search where measurement is easy instead of where the answer matters?",
    keywords: ["measurement", "data availability", "methodology"],
  },
];
