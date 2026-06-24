export interface Book {
  id: string;
  title: string;
  author: string;
  coverGradient: string;
  coverEmoji: string;
  ageRange: string;
  readingTime: string;
  rating: number;
}

export interface Category {
  id: string;
  emoji: string;
  title: string;
  description: string;
  color: string;
}

export interface AudioStory {
  id: string;
  title: string;
  duration: string;
  illustration: string;
  gradient: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  avatarColor: string;
  rating: number;
  comment: string;
}

export const books: Book[] = [
  {
    id: "1",
    title: "The Magic Tree House",
    author: "Lily Starlight",
    coverGradient: "from-violet-400 to-purple-600",
    coverEmoji: "🌳",
    ageRange: "5-7",
    readingTime: "12 min",
    rating: 4.9,
  },
  {
    id: "2",
    title: "Cosmic Puppy Adventures",
    author: "Max Orion",
    coverGradient: "from-sky-400 to-indigo-500",
    coverEmoji: "🐶",
    ageRange: "4-6",
    readingTime: "8 min",
    rating: 4.8,
  },
  {
    id: "3",
    title: "Princess of the Rainbow",
    author: "Emma Dreamweaver",
    coverGradient: "from-pink-400 to-rose-500",
    coverEmoji: "👸",
    ageRange: "6-8",
    readingTime: "15 min",
    rating: 5.0,
  },
  {
    id: "4",
    title: "Dino Detective Club",
    author: "Rex Boulder",
    coverGradient: "from-emerald-400 to-teal-600",
    coverEmoji: "🦕",
    ageRange: "7-9",
    readingTime: "18 min",
    rating: 4.7,
  },
  {
    id: "5",
    title: "Ocean Explorer Squad",
    author: "Coral Waters",
    coverGradient: "from-cyan-400 to-blue-500",
    coverEmoji: "🐠",
    ageRange: "5-8",
    readingTime: "10 min",
    rating: 4.9,
  },
  {
    id: "6",
    title: "Dragon's First Flight",
    author: "Flame Spark",
    coverGradient: "from-orange-400 to-red-500",
    coverEmoji: "🐉",
    ageRange: "8-10",
    readingTime: "20 min",
    rating: 4.8,
  },
];

export const categories: Category[] = [
  {
    id: "animals",
    emoji: "🦁",
    title: "Animals",
    description: "Meet furry friends & wild creatures",
    color: "from-amber-100 to-orange-200",
  },
  {
    id: "space",
    emoji: "🚀",
    title: "Space",
    description: "Blast off to distant galaxies",
    color: "from-indigo-100 to-violet-200",
  },
  {
    id: "fairy-tales",
    emoji: "🧚",
    title: "Fairy Tales",
    description: "Enchanted worlds & happy endings",
    color: "from-pink-100 to-rose-200",
  },
  {
    id: "dinosaurs",
    emoji: "🦖",
    title: "Dinosaurs",
    description: "Roar into prehistoric adventures",
    color: "from-green-100 to-emerald-200",
  },
  {
    id: "ocean",
    emoji: "🌊",
    title: "Ocean",
    description: "Dive deep with sea creatures",
    color: "from-cyan-100 to-sky-200",
  },
  {
    id: "princess",
    emoji: "🏰",
    title: "Princess",
    description: "Castles, crowns & royal quests",
    color: "from-purple-100 to-fuchsia-200",
  },
  {
    id: "dragons",
    emoji: "🐉",
    title: "Dragons",
    description: "Fire-breathing epic tales",
    color: "from-red-100 to-orange-200",
  },
  {
    id: "creativity",
    emoji: "🎨",
    title: "Creativity",
    description: "Art, music & imagination",
    color: "from-yellow-100 to-amber-200",
  },
];

export const audioStories: AudioStory[] = [
  {
    id: "1",
    title: "The Sleepy Moon Bear",
    duration: "8:24",
    illustration: "🌙",
    gradient: "from-indigo-200 to-purple-300",
  },
  {
    id: "2",
    title: "Captain Starlight's Voyage",
    duration: "12:10",
    illustration: "⭐",
    gradient: "from-sky-200 to-blue-300",
  },
  {
    id: "3",
    title: "The Giggling Garden",
    duration: "6:45",
    illustration: "🌻",
    gradient: "from-lime-200 to-green-300",
  },
  {
    id: "4",
    title: "Whispers of the Forest",
    duration: "10:30",
    illustration: "🦊",
    gradient: "from-amber-200 to-orange-300",
  },
];

export const activities: Activity[] = [
  {
    id: "puzzle",
    title: "Puzzle",
    description: "Piece together fun picture puzzles",
    icon: "🧩",
    color: "from-violet-100 to-purple-200",
  },
  {
    id: "coloring",
    title: "Coloring",
    description: "Color magical scenes & characters",
    icon: "🖍️",
    color: "from-pink-100 to-rose-200",
  },
  {
    id: "quiz",
    title: "Quiz",
    description: "Test your story knowledge",
    icon: "❓",
    color: "from-sky-100 to-blue-200",
  },
  {
    id: "alphabet",
    title: "Alphabet",
    description: "Learn letters with fun sounds",
    icon: "🔤",
    color: "from-amber-100 to-yellow-200",
  },
  {
    id: "numbers",
    title: "Numbers",
    description: "Count, add & explore math fun",
    icon: "🔢",
    color: "from-emerald-100 to-green-200",
  },
  {
    id: "matching",
    title: "Matching Game",
    description: "Match pairs & boost memory",
    icon: "🃏",
    color: "from-cyan-100 to-teal-200",
  },
  {
    id: "memory",
    title: "Memory Game",
    description: "Flip cards & find matches",
    icon: "🧠",
    color: "from-orange-100 to-amber-200",
  },
  {
    id: "story-builder",
    title: "Story Builder",
    description: "Create your own adventures",
    icon: "✏️",
    color: "from-fuchsia-100 to-pink-200",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sophie",
    role: "Age 7 · Young Reader",
    avatar: "S",
    avatarColor: "bg-kid-pink",
    rating: 5,
    comment:
      "I love the dragon stories! The pictures are so pretty and I can read all by myself now!",
  },
  {
    id: "2",
    name: "Marcus & Emma",
    role: "Parents of twins",
    avatar: "M",
    avatarColor: "bg-kid-primary",
    rating: 5,
    comment:
      "Our kids ask for ReadQuest every night. The reading rewards keep them motivated and excited to learn.",
  },
  {
    id: "3",
    name: "Jake",
    role: "Age 5 · Story Listener",
    avatar: "J",
    avatarColor: "bg-kid-accent",
    rating: 5,
    comment:
      "The audio stories are the best! I listen before bedtime and dream about space adventures.",
  },
  {
    id: "4",
    name: "Sarah Chen",
    role: "Mom of 3",
    avatar: "SC",
    avatarColor: "bg-kid-secondary",
    rating: 5,
    comment:
      "Finally an app I trust — no ads, great content, and I can track all three kids' progress easily.",
  },
];

export const parentFeatures = [
  "Safe Environment",
  "No Ads",
  "Educational Content",
  "Reading Reports",
  "Child Progress Tracking",
  "Offline Reading",
];

export const continueReadingBook = {
  title: "The Magic Tree",
  progress: 65,
  coverEmoji: "🌳",
  gradient: "from-emerald-400 to-teal-600",
};

export const readingChallenge = {
  title: "Weekly Challenge",
  description: "Read 5 stories this week to unlock a treasure!",
  progress: 3,
  total: 5,
  starsEarned: 3,
  totalStars: 5,
};
