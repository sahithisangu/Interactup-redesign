
import { programs } from "@/data/programs";
import type { Program, ProgramAudience, ProgramCategory } from "@/data/programs";

type QuizAudience =
  | "undergraduate"
  | "postgraduate"
  | "founder"
  | "professional"
  | "creative";

export type QuizAnswers = {
  audience: QuizAudience | "";
  goal: ProgramCategory | "";
  preference: string;
};

export const quizQuestions = [
  {
    id: "audience",
    title: "Which best describes you?",
    subtitle: "Let's understand where you are right now.",
    options: [
      { label: "Undergraduate student", value: "undergraduate" },
      { label: "Postgraduate / specialised learner", value: "postgraduate" },
      { label: "Early-stage founder", value: "founder" },
      { label: "Corporate professional", value: "professional" },
      { label: "Creative artist", value: "creative" },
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

const audienceMapping: Record<QuizAudience, ProgramAudience> = {
  undergraduate: "Students",
  postgraduate: "Students",
  founder: "Builders",
  professional: "Professionals",
  creative: "Global Community",
};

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

      if (
        answers.audience &&
        program.audience.includes(audienceMapping[answers.audience])
      ) {
        score += 2;
      }

      return { program, score };
    })
    .sort((a, b) => b.score - a.score || a.program.id - b.program.id)
    .slice(0, 3)
    .map((result) => result.program);
}
