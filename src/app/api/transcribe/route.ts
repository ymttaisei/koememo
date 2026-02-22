import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getOpenAI } from "@/lib/openai/client";
import { getOrganizePrompt, TITLE_PROMPT } from "@/lib/openai/prompts";
import { FREE_TIER, OutputFormat } from "@/types/memo";

const VALID_FORMATS: OutputFormat[] = ["memo", "bullets", "meeting_notes"];

export async function POST(request: NextRequest) {
  try {
    // 1. Auth check
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "認証が必要です。" },
        { status: 401 },
      );
    }

    // 2. Check subscription status
    const { data: subscription } = await supabase
      .from("subscriptions")
      .select("*")
      .eq("user_id", user.id)
      .in("status", ["active", "trialing"])
      .maybeSingle();

    const isSubscribed = !!subscription;

    // 3. Check free tier limits
    if (!isSubscribed) {
      const todayStart = new Date();
      todayStart.setUTCHours(0, 0, 0, 0);

      const { count, error: countError } = await supabase
        .from("memos")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .gte("created_at", todayStart.toISOString());

      if (countError) {
        console.error("Failed to count memos:", countError);
        return NextResponse.json(
          { error: "サーバーエラーが発生しました。" },
          { status: 500 },
        );
      }

      if ((count ?? 0) >= FREE_TIER.maxMemosPerDay) {
        return NextResponse.json(
          {
            error:
              "1日の無料利用上限に達しました。Proプランにアップグレードすると無制限にご利用いただけます。",
          },
          { status: 429 },
        );
      }
    }

    // 4. Parse FormData
    const formData = await request.formData();
    const audioFile = formData.get("audio");
    const format = (formData.get("format") as OutputFormat) || "memo";

    if (!audioFile || !(audioFile instanceof File)) {
      return NextResponse.json(
        { error: "音声ファイルが必要です。" },
        { status: 400 },
      );
    }

    if (!VALID_FORMATS.includes(format)) {
      return NextResponse.json(
        { error: "無効な出力形式です。" },
        { status: 400 },
      );
    }

    const openai = getOpenAI();

    // 5. Transcribe with Whisper
    const transcription = await openai.audio.transcriptions.create({
      model: "whisper-1",
      file: audioFile,
      language: "ja",
    });

    const rawTranscript = transcription.text;

    if (!rawTranscript) {
      return NextResponse.json(
        { error: "文字起こしに失敗しました。" },
        { status: 500 },
      );
    }

    // 6. Organize with GPT-4o-mini + Generate title (parallel)
    const [organizeResponse, titleResponse] = await Promise.all([
      openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: getOrganizePrompt(format) },
          { role: "user", content: rawTranscript },
        ],
      }),
      openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: TITLE_PROMPT },
          { role: "user", content: rawTranscript },
        ],
      }),
    ]);

    const organizedText =
      organizeResponse.choices[0]?.message?.content ?? null;
    const title = titleResponse.choices[0]?.message?.content?.trim() ?? null;

    // 7. Insert memo into Supabase
    const { data: memo, error: insertError } = await supabase
      .from("memos")
      .insert({
        user_id: user.id,
        title,
        raw_transcript: rawTranscript,
        organized_text: organizedText,
        output_format: format,
        audio_duration: null,
        status: "completed",
      })
      .select()
      .single();

    if (insertError) {
      console.error("Failed to insert memo:", insertError);
      return NextResponse.json(
        { error: "メモの保存に失敗しました。" },
        { status: 500 },
      );
    }

    // 8. Return the memo
    return NextResponse.json(memo);
  } catch (error) {
    console.error("Transcribe API error:", error);
    return NextResponse.json(
      { error: "処理中にエラーが発生しました。" },
      { status: 500 },
    );
  }
}
