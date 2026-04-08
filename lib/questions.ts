export type Dimension = "EI" | "SN" | "TF" | "JP";
export type Direction = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export interface Option {
  text: string;
  direction: Direction;
}

export interface Question {
  id: number;
  dimension: Dimension;
  text: string;
  options: Option[];
}

export const questions: Question[] = [
  // E/I — How you get energy
  {
    id: 1,
    dimension: "EI",
    text: "After a full day of social events, you feel…",
    options: [
      { text: "Energized — you want to keep going", direction: "E" },
      { text: "Satisfied, looking forward to the next one", direction: "E" },
      { text: "Drained and craving quiet time alone", direction: "I" },
      { text: "Relieved it's finally over", direction: "I" },
    ],
  },
  {
    id: 2,
    dimension: "EI",
    text: "When you're working through a difficult problem, you prefer to…",
    options: [
      { text: "Talk it through with someone out loud", direction: "E" },
      { text: "Bounce ideas around in a group", direction: "E" },
      { text: "Think it through privately before sharing", direction: "I" },
      { text: "Write it out or work through it alone", direction: "I" },
    ],
  },
  {
    id: 3,
    dimension: "EI",
    text: "In conversations, you tend to…",
    options: [
      { text: "Jump in quickly — you think as you speak", direction: "E" },
      { text: "Take initiative and steer the topic", direction: "E" },
      { text: "Listen carefully before speaking", direction: "I" },
      { text: "Prefer fewer, deeper conversations", direction: "I" },
    ],
  },

  // S/N — How you take in information
  {
    id: 4,
    dimension: "SN",
    text: "When making a decision, you focus more on…",
    options: [
      { text: "Facts and what you can verify", direction: "S" },
      { text: "What has worked in similar past situations", direction: "S" },
      { text: "Possibilities and what could be", direction: "N" },
      { text: "Patterns, gut instincts, and deeper meaning", direction: "N" },
    ],
  },
  {
    id: 5,
    dimension: "SN",
    text: "You are more naturally drawn to…",
    options: [
      { text: "Practical, concrete, step-by-step plans", direction: "S" },
      { text: "Mastering specific skills and real techniques", direction: "S" },
      { text: "Abstract concepts and future possibilities", direction: "N" },
      { text: "Unconventional and imaginative ideas", direction: "N" },
    ],
  },
  {
    id: 6,
    dimension: "SN",
    text: "When someone tells you a story, you pay most attention to…",
    options: [
      { text: "The specific facts and details", direction: "S" },
      { text: "The sequence — exactly what happened", direction: "S" },
      { text: "The meaning or theme behind it", direction: "N" },
      { text: "How it connects to bigger ideas", direction: "N" },
    ],
  },

  // T/F — How you make decisions
  {
    id: 7,
    dimension: "TF",
    text: "When a friend comes to you with a problem, you tend to…",
    options: [
      { text: "Analyze the situation and offer solutions", direction: "T" },
      { text: "Give honest feedback, even if it stings", direction: "T" },
      { text: "Listen and validate how they're feeling", direction: "F" },
      { text: "Focus on what they need emotionally", direction: "F" },
    ],
  },
  {
    id: 8,
    dimension: "TF",
    text: "You believe the best decisions are made by…",
    options: [
      { text: "Logical analysis and objective criteria", direction: "T" },
      { text: "Separating emotion from the equation", direction: "T" },
      { text: "Weighing the impact on the people involved", direction: "F" },
      { text: "Staying true to your values, even if impractical", direction: "F" },
    ],
  },
  {
    id: 9,
    dimension: "TF",
    text: "Others would most likely describe you as…",
    options: [
      { text: "Rational and direct", direction: "T" },
      { text: "Analytical and fair", direction: "T" },
      { text: "Warm and considerate", direction: "F" },
      { text: "Empathetic and values-driven", direction: "F" },
    ],
  },

  // J/P — How you structure your life
  {
    id: 10,
    dimension: "JP",
    text: "Your desk or living space is typically…",
    options: [
      { text: "Organized — everything has a place", direction: "J" },
      { text: "Neat and purposefully arranged", direction: "J" },
      { text: "Works-in-progress scattered everywhere", direction: "P" },
      { text: "Organized chaos — you know where things are", direction: "P" },
    ],
  },
  {
    id: 11,
    dimension: "JP",
    text: "You prefer to…",
    options: [
      { text: "Plan ahead and follow a clear schedule", direction: "J" },
      { text: "Have decisions made and things settled", direction: "J" },
      { text: "Keep options open and decide as you go", direction: "P" },
      { text: "Adapt spontaneously to what comes up", direction: "P" },
    ],
  },
  {
    id: 12,
    dimension: "JP",
    text: "When a deadline approaches, you…",
    options: [
      { text: "Have finished well before it arrives", direction: "J" },
      { text: "Feel anxious if you're not already ahead", direction: "J" },
      { text: "Work best under last-minute pressure", direction: "P" },
      { text: "Usually finish right at — or just past — the deadline", direction: "P" },
    ],
  },
];
