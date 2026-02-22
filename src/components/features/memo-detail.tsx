"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Copy, Check, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { deleteMemo } from "@/actions/memo";
import type { Memo } from "@/types/memo";
import { OUTPUT_FORMAT_LABELS } from "@/types/memo";

interface MemoDetailProps {
  memo: Memo;
}

export function MemoDetail({ memo }: MemoDetailProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [showRaw, setShowRaw] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleCopy = async () => {
    if (!memo.organized_text) return;
    await navigator.clipboard.writeText(memo.organized_text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    await deleteMemo(memo.id);
    router.push("/dashboard");
  };

  const date = new Date(memo.created_at);
  const formattedDate = `${date.getFullYear()}/${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getDate().toString().padStart(2, "0")} ${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.push("/dashboard")}
        >
          <ArrowLeft className="size-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-xl font-bold">
            {memo.title || "無題のメモ"}
          </h1>
          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <span>{formattedDate}</span>
            <Badge variant="outline" className="text-xs">
              {OUTPUT_FORMAT_LABELS[memo.output_format]}
            </Badge>
            {memo.audio_duration && (
              <span>
                {Math.floor(memo.audio_duration / 60)}:
                {(memo.audio_duration % 60).toString().padStart(2, "0")}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardContent className="pt-6">
          {memo.organized_text ? (
            <div className="whitespace-pre-wrap text-sm leading-relaxed">
              {memo.organized_text}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              テキストがありません。
            </p>
          )}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-2">
        <Button onClick={handleCopy} variant="outline" className="gap-2">
          {copied ? (
            <>
              <Check className="size-4" />
              コピーしました
            </>
          ) : (
            <>
              <Copy className="size-4" />
              コピー
            </>
          )}
        </Button>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="gap-2 text-destructive hover:text-destructive">
              <Trash2 className="size-4" />
              削除
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>メモを削除しますか？</DialogTitle>
              <DialogDescription>
                この操作は取り消せません。メモは完全に削除されます。
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="destructive"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "削除中..." : "削除する"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Raw Transcript */}
      {memo.raw_transcript && (
        <div>
          <button
            onClick={() => setShowRaw(!showRaw)}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            {showRaw ? (
              <ChevronUp className="size-4" />
            ) : (
              <ChevronDown className="size-4" />
            )}
            元の文字起こしを見る
          </button>
          {showRaw && (
            <Card className="mt-2">
              <CardContent className="pt-4">
                <p className="whitespace-pre-wrap text-sm text-muted-foreground leading-relaxed">
                  {memo.raw_transcript}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
