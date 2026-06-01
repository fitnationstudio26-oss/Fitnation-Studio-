import { PricingPlan, Transformation, Workout } from './types';

export const pricingPlans: PricingPlan[] = [
  {
    id: 'standard',
    name: 'STANDARD PLAN',
    price: 30,
    features: [
      'Access to workout library',
      'Basic diet guidance',
      'BMI calculator access',
      'Calories tracker',
      'Weekly workout schedule',
      'Community support group',
      'Mobile app access',
      'Progress tracker',
      'Beginner workout plans',
      'Home workout routines'
    ]
  },
  {
    id: 'premium',
    name: 'PREMIUM PLAN',
    price: 75,
    highlight: true,
    features: [
      'Everything in Standard Plan',
      'Personalized workout plans',
      '1-on-1 trainer consultation',
      'Advanced nutrition guidance',
      'Monthly body assessment',
      'Video coaching support',
      'Live fitness classes',
      'Custom calorie targets',
      'Premium fitness tools',
      'Transformation monitoring'
    ]
  },
  {
    id: 'elite',
    name: 'ELITE TRANSFORMATION',
    price: 150,
    features: [
      'Dedicated personal trainer',
      'Full customized meal planning',
      'Daily progress tracking',
      'Weekly video consultations',
      'Mental wellness support',
      'Recovery & mobility programs',
      'Corporate wellness access',
      'Priority customer support',
      'VIP fitness community'
    ]
  }
];

export const workouts: Workout[] = [
  {
    id: 'w1',
    category: 'Chest',
    level: 'Beginner',
    title: 'Standard Push-ups',
    description: 'A fundamental bodyweight exercise that targets the chest, shoulders, and triceps.',
    instructions: [
      'Start in a plank position with hands slightly wider than shoulder-width.',
      'Lower your body until your chest nearly touches the floor.',
      'Push your body up back to the starting position.',
      'Keep your core engaged throughout the movement.'
    ],
    imageUrl: 'https://placehold.co/800x600/001e38/ffffff?text=Beginner+Chest+Workout',
    targetGender: 'Unisex'
  },
  {
    id: 'w2',
    category: 'Legs',
    level: 'Intermediate',
    title: 'Barbell Glute Bridges',
    description: 'Excellent for targeting the glutes and building lower body power. Ideal for women focusing on lower body hyperatrophy, and great for all.',
    instructions: [
      'Lie on your back with knees bent and feet flat on the floor.',
      'Place a barbell across your hips (use a pad for comfort).',
      'Squeeze your glutes and push your hips toward the ceiling.',
      'Hold at the top for a second, then slowly lower down.'
    ],
    imageUrl: 'https://placehold.co/800x600/f8fafc/001e38?text=Intermediate+Legs+Workout',
    targetGender: 'Women'
  },
  {
    id: 'w3',
    category: 'Back',
    level: 'Advanced',
    title: 'Weighted Pull-ups',
    description: 'Advanced back and bicep builder. Excellent lat isolation.',
    instructions: [
      'Attach a weight belt with desired plates.',
      'Grip the pull-up bar slightly wider than shoulder-width.',
      'Pull yourself up until your chin clears the bar.',
      'Lower yourself back down with control.'
    ],
    imageUrl: 'https://placehold.co/800x600/001e38/ffffff?text=Advanced+Back+Workout',
    targetGender: 'Men'
  },
  {
    id: 'w4',
    category: 'Core',
    level: 'Beginner',
    title: 'Forearm Planks',
    description: 'Core stabilization exercise ensuring overall mid-section strength.',
    instructions: [
      'Start resting on your forearms and toes, body in a straight line.',
      'Keep your elbows directly under your shoulders.',
      'Engage your abdominal muscles and do not let your hips sag.',
      'Hold the position for 30-60 seconds.'
    ],
    imageUrl: 'https://placehold.co/800x600/f8fafc/001e38?text=Beginner+Core+Workout',
    targetGender: 'Unisex'
  },
  {
    id: 'w5',
    category: 'Arms',
    level: 'Intermediate',
    title: 'Dumbbell Hammer Curls',
    description: 'Targets the brachialis to build thicker arms.',
    instructions: [
      'Stand holding a dumbbell in each hand by your sides, palms facing your legs.',
      'Keep your elbows tucked in securely to your sides.',
      'Curl the weights upward while maintaining the neutral grip.',
      'Squeeze at the top, then lower with control.'
    ],
    imageUrl: 'https://placehold.co/800x600/001e38/ffffff?text=Intermediate+Arms+Workout',
    targetGender: 'Men'
  },
  {
    id: 'w6',
    category: 'Cardio',
    level: 'Advanced',
    title: 'HIIT Treadmill Sprints',
    description: 'High-Intensity Interval Training for maximum fat burn.',
    instructions: [
      'Warm up with a light jog for 5 minutes.',
      'Sprint at 90% of your maximum speed for 30 seconds.',
      'Jump to the sides of the treadmill and rest for 30-45 seconds.',
      'Repeat for 10-15 intervals, then cool down.'
    ],
    imageUrl: 'https://placehold.co/800x600/f8fafc/001e38?text=Advanced+Cardio+Workout',
    targetGender: 'Unisex'
  }
];

export const transformations: Transformation[] = [
  {
    id: 't1',
    name: 'Sarah J.',
    story: 'Lost 25lbs in 3 months with our Fat Loss Program.',
    imageUrl: 'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 't2',
    name: 'Michael T.',
    story: 'Gained 15lbs of lean muscle in our Muscle Building Program.',
    imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=600'
  }
]
