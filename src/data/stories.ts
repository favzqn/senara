export interface Story {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tags: string[];
  age: string;
  series: string;
  featured: boolean;
  thumbnail: string;
  duration: number;
  chapters: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  learningOutcomes: string[];
  author: string;
  scriptBy?: string;
  collaboration?: string;
  createdAt: string;
  releaseDate: string;
  status: 'published' | 'draft' | 'coming-soon';
  voiceActed: boolean;
  hasChoices: boolean;
  hasAchievements: boolean;
}

export const allStoriesData: Story[] = [
  {
    id: "pahlawan-kesehatan-mental",
    title: "Mental Health Hero",
    description: "Join Vani as she faces emotional challenges and discovers the true strength in maintaining mental health.",
    longDescription: "Mental health is not a weakness. It is a strength. Follow Vani's journey through emotional challenges, from anxiety to depression, while learning to recognize signs of mental disorders and understanding when to seek help. Through 5 in-depth chapters, you'll uncover myths surrounding mental health, reduce stigma, and master relaxation techniques you can practice right away. Be a Mental Health Hero, not just for yourself, but for the people you love.",
    category: "mind-emotions",
    tags: ["Mental Health", "Emotional Skills", "Self-Care"],
    age: "13+",
    series: "Mental Health Series",
    featured: true,
    thumbnail: "assets/thumbnails/pahlawan-kesehatan-mental.svg",
    duration: 45,
    chapters: 5,
    difficulty: "Intermediate",
    learningOutcomes: [
      "Understand mental health literacy concepts",
      "Recognize symptoms of mental disorders",
      "Reduce stigma towards mental health",
      "Know when to seek professional help",
      "Learn relaxation techniques (Box Breathing, Progressive Muscle Relaxation)"
    ],
    author: "Senara Team",
    scriptBy: "Diceritain Team",
    collaboration: "In partnership with diceritain.id",
    createdAt: "2024-01-15",
    releaseDate: "2024-01-15",
    status: "published",
    voiceActed: true,
    hasChoices: true,
    hasAchievements: true
  },
  {
    id: "teman-baru-di-kelas-8b",
    title: "New Friend in Class 8B",
    description: "Follow Alya, a Deaf student joining a new class, and Rafi who learns to be a good friend through BISINDO.",
    longDescription: "A warm story about inclusion and sign language. Alya is a Deaf student who just transferred to Class 8B. Through Rafi's journey learning BISINDO and classmates who begin to understand how to communicate with Alya, you'll learn about empathy, inclusion, and the basics of Indonesian Sign Language (BISINDO). A story about friendship that transcends language barriers.",
    category: "relationships-social",
    tags: ["Inclusion", "BISINDO", "Sign Language", "Empathy", "Friendship"],
    age: "10+",
    series: "Inklusi Series",
    featured: true,
    thumbnail: "assets/thumbnails/teman-baru-di-kelas-8b.svg",
    duration: 25,
    chapters: 8,
    difficulty: "Beginner",
    learningOutcomes: [
      "Understand how to communicate with Deaf friends",
      "Learn the basics of BISINDO (Indonesian Sign Language)",
      "Build empathy and inclusion in school environments",
      "Appreciate diverse ways of communicating",
      "Learn to be a good ally for friends with disabilities"
    ],
    author: "Senara Team",
    scriptBy: "Senara Team",
    createdAt: "2024-12-10",
    releaseDate: "2024-12-10",
    status: "coming-soon",
    voiceActed: false,
    hasChoices: true,
    hasAchievements: true
  }
];


