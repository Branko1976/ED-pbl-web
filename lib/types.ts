export type CharacterKey =
  | "ngozi" | "dr_dhar" | "paramedic" | "resus_nurse" | "dr_k" | "consultant"
  | "husband" | "gary" | "dr_humphrey" | "jack" | "kostas" | "narrator";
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

// Kept in sync with data/case.js (CHARACTERS). Duplicated here so client
// bundles don't import the tutor-only rubric data.
export const CHARACTER_LABELS: Record<string, string> = {
  ngozi: "Ngozi (patient)",
  dr_dhar: "Dr Dhar (GP)",
  paramedic: "Paramedic Sam",
  resus_nurse: "Hannah Ryan (resus nurse)",
  dr_k: "Dr K (team leader)",
  consultant: "Dr Chris Young (consultant)",
  husband: "Michael (husband)",
  gary: "Gary (cyclist)",
  dr_humphrey: "Dr Humphrey (ED)",
  jack: "Jack (patient)",
  kostas: "Kostas (researcher)",
  narrator: "Narrator / Examiner",
  student: "You",
};

export const CHARACTER_COLORS: Record<string, string> = {
  ngozi: "#B85C38",
  dr_dhar: "#3D6B5C",
  paramedic: "#2F6690",
  resus_nurse: "#8E6C8A",
  dr_k: "#1F5F8B",
  consultant: "#4A7A8C",
  husband: "#7A5C3E",
  gary: "#C0392B",
  dr_humphrey: "#2E5E4E",
  jack: "#A0522D",
  kostas: "#5B7553",
  narrator: "#8A8478",
};

export const STEPS_ORDER = [
  "ngozi_a", "ngozi_b",
  "resus_a", "resus_b",
  "gary_a", "gary_b",
  "resus_c",
  "jack_a", "jack_b",
  "kostas_a", "kostas_b",
];

// The source video is shown in class (no public link), so steps show a
// timestamp for the tutor rather than a link.
export function formatClipTime(seconds?: number): string {
  const s = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
