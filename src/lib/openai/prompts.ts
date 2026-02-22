import { OutputFormat } from "@/types/memo";

const ORGANIZE_PROMPTS: Record<OutputFormat, string> = {
  memo: "以下の文字起こしを、読みやすいメモに整理してください。話し言葉を自然な書き言葉に変換し、重要なポイントを明確にしてください。原文の意図を損なわないように注意してください。",
  bullets:
    "以下の文字起こしを、簡潔な箇条書きにまとめてください。各ポイントを明確に、優先度順に整理してください。",
  meeting_notes:
    "以下の文字起こしを、議事録形式にまとめてください。日時・参加者（言及があれば）・議題・決定事項・アクションアイテムの形式で整理してください。",
};

export function getOrganizePrompt(format: OutputFormat): string {
  return ORGANIZE_PROMPTS[format];
}

export const TITLE_PROMPT =
  "以下のテキストの内容を表す、10文字以内の短いタイトルを生成してください。タイトルのみを出力してください。";
