export interface AvatarOption {
  id: string;
  emoji: string;
  label: string;
  color: string;
}

export const CHILD_AVATARS: AvatarOption[] = [
  { id: "lion", emoji: "🦁", label: "Leo", color: "from-amber-400 to-orange-500" },
  { id: "fox", emoji: "🦊", label: "Foxy", color: "from-orange-400 to-red-500" },
  { id: "bear", emoji: "🐻", label: "Bruno", color: "from-amber-500 to-yellow-600" },
  { id: "rabbit", emoji: "🐰", label: "Bunny", color: "from-pink-300 to-rose-400" },
  { id: "panda", emoji: "🐼", label: "Panda", color: "from-gray-300 to-gray-500" },
  { id: "unicorn", emoji: "🦄", label: "Sparkle", color: "from-purple-300 to-pink-400" },
  { id: "dragon", emoji: "🐉", label: "Draco", color: "from-emerald-400 to-teal-600" },
  { id: "owl", emoji: "🦉", label: "Ollie", color: "from-indigo-400 to-violet-500" },
  { id: "cat", emoji: "🐱", label: "Whiskers", color: "from-orange-300 to-amber-400" },
  { id: "dog", emoji: "🐶", label: "Buddy", color: "from-yellow-400 to-amber-500" },
  { id: "frog", emoji: "🐸", label: "Ribbit", color: "from-green-400 to-emerald-500" },
  { id: "penguin", emoji: "🐧", label: "Pip", color: "from-sky-300 to-blue-400" },
];

export function getAvatar(id: string): AvatarOption | undefined {
  return CHILD_AVATARS.find((a) => a.id === id);
}

export const READING_LEVELS = [
  { value: "beginner", label: "Beginner", description: "Just starting out" },
  { value: "intermediate", label: "Intermediate", description: "Growing reader" },
  { value: "advanced", label: "Advanced", description: "Confident reader" },
];
