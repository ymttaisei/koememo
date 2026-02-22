export type OutputFormat = "memo" | "bullets" | "meeting_notes";

export const OUTPUT_FORMAT_LABELS: Record<OutputFormat, string> = {
  memo: "メモ",
  bullets: "箇条書き",
  meeting_notes: "議事録",
};

export type MemoStatus = "processing" | "completed" | "failed";

export interface Memo {
  id: string;
  user_id: string;
  title: string | null;
  raw_transcript: string | null;
  organized_text: string | null;
  output_format: OutputFormat;
  audio_duration: number | null;
  status: MemoStatus;
  created_at: string;
  updated_at: string;
}

export const FREE_TIER = {
  maxMemosPerDay: 3,
  maxRecordingSeconds: 180, // 3 minutes
} as const;

export const PRO_TIER = {
  maxMemosPerDay: Infinity,
  maxRecordingSeconds: 600, // 10 minutes
} as const;
