"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Mic, Square, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  OutputFormat,
  OUTPUT_FORMAT_LABELS,
  FREE_TIER,
  PRO_TIER,
} from "@/types/memo";

interface RecorderProps {
  isPro: boolean;
  remainingToday: number;
}

export function Recorder({ isPro, remainingToday }: RecorderProps) {
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [duration, setDuration] = useState(0);
  const [format, setFormat] = useState<OutputFormat>("memo");
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const maxSeconds = isPro
    ? PRO_TIER.maxRecordingSeconds
    : FREE_TIER.maxRecordingSeconds;

  const cleanup = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    mediaRecorderRef.current = null;
    chunksRef.current = [];
  }, []);

  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  const stopAndProcess = useCallback(async () => {
    return new Promise<Blob>((resolve) => {
      const recorder = mediaRecorderRef.current;
      if (!recorder || recorder.state === "inactive") {
        resolve(new Blob());
        return;
      }
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        resolve(blob);
      };
      recorder.stop();
    });
  }, []);

  const startRecording = async () => {
    setError(null);

    if (remainingToday <= 0 && !isPro) {
      setError(
        "1日の無料利用上限に達しました。Proプランにアップグレードすると無制限にご利用いただけます。",
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const recorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : "audio/webm",
      });
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.start(1000);
      setIsRecording(true);
      setDuration(0);

      timerRef.current = setInterval(() => {
        setDuration((prev) => {
          const next = prev + 1;
          if (next >= maxSeconds) {
            handleStop();
          }
          return next;
        });
      }, 1000);
    } catch {
      setError(
        "マイクへのアクセスが拒否されました。ブラウザの設定からマイクを許可してください。",
      );
    }
  };

  const handleStop = useCallback(async () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRecording(false);
    setIsProcessing(true);

    try {
      const audioBlob = await stopAndProcess();

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }

      if (audioBlob.size === 0) {
        setError("録音データが空です。もう一度お試しください。");
        setIsProcessing(false);
        return;
      }

      const formData = new FormData();
      formData.append("audio", audioBlob, "recording.webm");
      formData.append("format", format);

      const res = await fetch("/api/transcribe", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "処理中にエラーが発生しました。");
        setIsProcessing(false);
        return;
      }

      setDuration(0);
      setIsProcessing(false);
      router.refresh();
    } catch {
      setError("処理中にエラーが発生しました。");
      setIsProcessing(false);
    }
  }, [stopAndProcess, format, router]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const remainingSeconds = maxSeconds - duration;

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Record Button */}
      <button
        onClick={isRecording ? handleStop : startRecording}
        disabled={isProcessing}
        className={`relative flex items-center justify-center rounded-full transition-all duration-300 ${
          isProcessing
            ? "h-24 w-24 cursor-not-allowed bg-muted sm:h-32 sm:w-32"
            : isRecording
              ? "h-28 w-28 bg-red-500 shadow-[0_0_0_8px_rgba(239,68,68,0.15)] hover:bg-red-600 sm:h-36 sm:w-36"
              : "h-24 w-24 bg-rose-500 hover:bg-rose-600 hover:scale-105 sm:h-32 sm:w-32"
        }`}
      >
        {isProcessing ? (
          <Loader2 className="size-8 animate-spin text-muted-foreground sm:size-10" />
        ) : isRecording ? (
          <>
            <div className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-20" />
            <Square className="relative size-8 text-white sm:size-10" />
          </>
        ) : (
          <Mic className="size-8 text-white sm:size-10" />
        )}
      </button>

      {/* Status Text */}
      <div className="text-center">
        {isProcessing ? (
          <p className="text-sm text-muted-foreground">
            AIが文章を整理中...
          </p>
        ) : isRecording ? (
          <div className="space-y-1">
            <p className="font-mono text-3xl tabular-nums">
              {formatTime(duration)}
            </p>
            <p className="text-xs text-muted-foreground">
              残り {formatTime(remainingSeconds)}
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            タップして録音開始
          </p>
        )}
      </div>

      {/* Format Selector */}
      {!isRecording && !isProcessing && (
        <div className="flex gap-2">
          {(Object.entries(OUTPUT_FORMAT_LABELS) as [OutputFormat, string][]).map(
            ([key, label]) => (
              <Button
                key={key}
                variant={format === key ? "default" : "outline"}
                size="sm"
                onClick={() => setFormat(key)}
                className="rounded-full"
              >
                {label}
              </Button>
            ),
          )}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <p className="max-w-sm text-center text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
