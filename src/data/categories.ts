export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const allCategoriesData: Category[] = [
  {
    id: 'mind-emotions',
    title: 'Mind & Emotions',
    description: 'Managing insecurity, anxiety, overthinking, and loneliness through relatable stories.',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z"/><path d="M10 21h4"/><path d="M9 9h6"/><path d="M12 9v4"/></svg>',
    color: 'rgba(248, 223, 255, 0.25)',
  },
  {
    id: 'relationships-social',
    title: 'Relationships & Social Dynamics',
    description: 'Navigating friendships, toxic people, dating, and conflict resolution.',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    color: 'rgba(254, 205, 211, 0.3)',
  },
];

export function getCategoryById(id: string): Category | undefined {
  return allCategoriesData.find(cat => cat.id === id);
}
