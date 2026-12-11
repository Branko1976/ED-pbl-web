export type CharacterKey =
  | "neil" | "gary" | "phil" | "harold" | "dennis" | "liam" | "liam_mum"
  | "trevor" | "mark" | "vera" | "karen" | "narrator";
export type SenderKey = CharacterKey | "student";

export interface CaseStep {
  key: string;
  order: number;
  label: string;
  settingNote: string;
  availableCharacters: CharacterKey[];
  patient?: string;
  clipStart?: number;
}

export interface CaseMeta {
  id: string;
  title: string;
  subtitle: string;
  objectives: string[];
}

export interface Language {
  code: string;
  label: string;
}

export interface Message {
  id: string;
  stepKey: string;
  sender: SenderKey;
  addressedTo: CharacterKey | null;
  content: string;
  createdAt: string;
}

export interface RubricItem {
  criterion: string;
  met: boolean | "partial";
  note: string;
}

export interface AiScoreResult {
  score: number | null;
  feedback: string;
  rubric: RubricItem[];
  strengths: string[];
  areas_for_improvement: string[];
}

export interface TutorReview {
  score: number;
  feedback: string;
  reviewed: true;
}

export interface StepScore {
  ai: AiScoreResult | null;
  tutor: TutorReview | null;
}

export interface SessionData {
  id: string;
  displayName: string;
  currentStepKey: string;
  language: string;
  startedAt: string;
  updatedAt: string;
  messages: Message[];
  scores: Record<string, StepScore>;
}

// ── Live classroom / room mode ────────────────────────────────────────────────
// Chat is shared per room+step: every student working on a step sees the same
// conversation, tagged with who said what. Each student's progress/scores stay
// separate; the tutor dashboard filters the shared chat down to one student.

export interface RoomChatMessage {
  id: string;
  studentId: string;
  studentName: string;
  stepKey: string;
  characterKey: CharacterKey;
  sender: SenderKey;
  addressedTo: CharacterKey | null;
  content: string;
  createdAt: string;
}

export interface RoomStudentProgress {
  id: string;
  displayName: string;
  language: string;
  currentStepKey: string;
  startedAt: string;
  updatedAt: string;
  lastSeenAt: string;
  scores: Record<string, StepScore>;
}

// Kept in sync with data/case.js (CHARACTERS[*].short / .color). Duplicated
// here so client bundles don't import the tutor-only rubric data.
export const CHARACTER_LABELS: Record<string, string> = {
  neil: "Neil (patient)",
  gary: "Gary (patient)",
  phil: "Paramedic Phil",
  harold: "Harold (patient)",
  dennis: "Dennis (friend)",
  liam: "Liam (patient)",
  liam_mum: "Liam's mum",
  trevor: "Trevor (patient)",
  mark: "Mark (son)",
  vera: "Vera (patient)",
  karen: "Karen (daughter)",
  narrator: "Narrator / Examiner",
  student: "You",
};

export const CHARACTER_COLORS: Record<string, string> = {
  neil: "#B85C38",
  gary: "#A0522D",
  phil: "#2F6690",
  harold: "#7A5C3E",
  dennis: "#5B7553",
  liam: "#C0392B",
  liam_mum: "#8E6C8A",
  trevor: "#3D6B5C",
  mark: "#4A7A8C",
  vera: "#6B5B95",
  karen: "#B5838D",
  narrator: "#8A8478",
};

export const STEPS_ORDER = [
  "neil_a", "neil_b",
  "gary_a", "gary_b",
  "harold_a", "harold_b",
  "liam_a", "liam_b",
  "trevor_a", "trevor_b",
  "vera_a", "vera_b",
];

export const VIDEO_URL = "https://www.youtube.com/watch?v=R-ruUjE_s20";
export function clipUrl(seconds?: number): string {
  return `${VIDEO_URL}&t=${Math.max(0, Math.floor(seconds || 0))}s`;
}
