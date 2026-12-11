
import { programs } from "@/data/programs";
import type { Program, ProgramAudience, ProgramCategory } from "@/data/programs";

export type QuizAnswers = {
  audience: ProgramAudience | "";
  goal: ProgramCategory | "";
  preference: string;
};

export const quizQuestions = [
  {
    id: "audience",
    title: "Which best describes you?",
    subtitle: "Let's understand where you are right now.",
    options: [
      { label: "Undergraduate student", value: "Students" },
      { label: "Postgraduate / specialised learner", value: "Students" },
      { label: "Early-stage founder", value: "Builders" },
      { label: "Corporate professional", value: "Professionals" },
      { label: "Creative artist", value: "Global Community" },
    ],
  },
  {
    id: "goal",
    title: "What would you like to develop?",
    subtitle: "Choose the area you want to explore.",
    options: [
      { label: "Communication and stage confidence", value: "Soft Skills & Stage" },
      { label: "Career and professional skills", value: "Hard Skills & Careers" },
      { label: "Execution and entrepreneurship", value: "Execution & Startups" },
      { label: "Networking and global exposure", value: "Wellness & Global" },
    ],
  },
  {
    id: "preference",
    title: "What kind of experience interests you?",
    subtitle: "Choose the experience that sounds most exciting.",
    options: [
      { label: "Speaking, debates and confidence", value: "speaking" },
      { label: "Learning skills and career growth", value: "career" },
      { label: "Building ideas and executing projects", value: "building" },
      { label: "Networking, wellbeing and global connections", value: "connections" },
    ],
  },
];

export function getQuizRecommendations(answers: QuizAnswers): Program[] {
  const preferenceCategories: Record<string, ProgramCategory> = {
    speaking: "Soft Skills & Stage",
    career: "Hard Skills & Careers",
    building: "Execution & Startups",
    connections: "Wellness & Global",
  };

  const preferenceCategory = preferenceCategories[answers.preference];

  return [...programs]
    .map((program) => {
      let score = 0;

      if (program.category === answers.goal) score += 4;
      if (program.category === preferenceCategory) score += 3;
      if (program.audience.includes(answers.audience as ProgramAudience)) {
        score += 2;
      }

      return { program, score };
    })
    .sort((a, b) => b.score - a.score || a.program.id - b.program.id)
    .slice(0, 3)
    .map((result) => result.program);
}
