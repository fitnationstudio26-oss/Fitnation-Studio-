export type ViewState = 'home' | 'about' | 'pricing' | 'tools' | 'workouts';

export interface Workout {
  id: string;
  category: 'Chest' | 'Back' | 'Shoulders' | 'Arms' | 'Legs' | 'Core' | 'Cardio';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  description: string;
  instructions: string[];
  imageUrl: string;
  targetGender?: 'Men' | 'Women' | 'Unisex';
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  highlight?: boolean;
}

export interface Transformation {
  id: string;
  name: string;
  story: string;
  imageUrl: string;
}
