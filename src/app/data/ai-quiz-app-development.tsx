
import * as SolarIcons from "../ai-quiz-app-development/solarIcons";

export const caseStudiesData = [
    {
        icon: SolarIcons.QuizIcon1,
        title: "Reducing Onboarding Friction",
        points: [
            "Many users needed immediate access to gameplay without mandatory registration, while the product still had to encourage conversion into registered accounts.",
        ],
    },
    {
        icon: SolarIcons.QuizIcon2,
        title: "Managing Large Question Banks",
        points: [
            "Questions had to be organized across multiple categories, difficulty levels, formats, and languages without creating excessive administrative overhead.",
        ],
    },
    {
        icon: SolarIcons.QuizIcon3,
        title: "Supporting Multilingual Content",
        points: [
            "The application needed a practical way to translate quiz content dynamically without repeatedly translating the same questions and increasing processing overhead.",
        ],
    },
    {
        icon: SolarIcons.QuizIcon4,
        title: "Designing A Balanced Reward Economy",
        points: [
            "Hearts, coins, streaks, speed bonuses, penalties, star ratings, and progression needed to work together without making the game either too restrictive or too easy.",
        ],
    },
    {
        icon: SolarIcons.QuizIcon5,
        title: "Ensuring Reliable AI Assistance",
        points: [
            "AI-generated hints needed to remain available even when an external AI service was unavailable or returned an unsuitable response.",
        ],
    },
    {
        icon: SolarIcons.QuizIcon6,
        title: "Scaling Content Operations",
        points: [
            "The administration layer needed efficient tools for adding, updating, archiving, seeding, and bulk-managing questions as the content library expanded.",
        ],
    },
];

export const chipsData = [
  {
    title: "Multiple Question Formats",
    description: "The application supports multiple choice questions, true/false, fill-in-the-blanks, image-based questions, option-image questions, matching pairs, and multiple correct answers.",
  },
  {
    title: "Adaptive Difficulty Progression",
    description: "Players advance from easy to medium and hard difficulty levels based on performance, helping maintain an appropriate level of challenge.",
  },
  {
    title: "Interactive Lifelines",
    description: "The platform includes multiple gameplay assistance options like AI Hint, 50-50, Change Question, and Stop Timer.",
  },
  {
    title: "Guest Heart Economy",
    description: "Guest players use a heart-based participation model with refill cooldowns and daily limits, helping manage gameplay frequency while encouraging registration.",
  },
  {
    title: "Reward & Progression System",
    description: "Registered users benefit from coins, streaks, speed rewards, penalties, star ratings, and category progression.",
  },
  {
    title: "Multilingual Quiz Delivery",
    description: "Dynamic translation and caching enable the same question library to support users across multiple languages without duplicating content management effort.",
  },
  {
    title: "Player Analytics",
    description: "The platform tracks player activity and category-level completion metrics to provide insight into engagement and performance.",
  },
  {
    title: "Scalable Content Administration",
    description: "Bulk upload, archiving, question seeding, and category management capabilities simplify content operations as the platform grows.",
  },
  {
    title: "Reliable AI Assistance",
    description: "Fallback mechanisms ensure that core gameplay does not depend entirely on live AI availability, improving platform resilience.",
  },
];
