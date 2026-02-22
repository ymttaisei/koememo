"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Memo } from "@/types/memo";
import { OUTPUT_FORMAT_LABELS } from "@/types/memo";

function relativeTime(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diff = Math.floor((now - date) / 1000);

  if (diff < 10) return "たった今";
  if (diff < 60) return `${diff}秒前`;
  if (diff < 3600) return `${Math.floor(diff / 60)}分前`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}時間前`;
  if (diff < 172800) return "昨日";
  if (diff < 604800) return `${Math.floor(diff / 86400)}日前`;

  const d = new Date(dateStr);
  return `${d.getFullYear()}/${(d.getMonth() + 1).toString().padStart(2, "0")}/${d.getDate().toString().padStart(2, "0")}`;
}

interface MemoCardProps {
  memo: Memo;
}

export function MemoCard({ memo }: MemoCardProps) {
  const preview = memo.organized_text
    ? memo.organized_text.slice(0, 100) + (memo.organized_text.length > 100 ? "..." : "")
    : "";

  return (
    <Link href={`/dashboard/memo/${memo.id}`}>
      <Card className="cursor-pointer transition-colors hover:bg-accent/50">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base leading-snug">
              {memo.title || "無題のメモ"}
            </CardTitle>
            <div className="flex shrink-0 items-center gap-1.5">
              {memo.status === "processing" && (
                <Badge variant="secondary">処理中</Badge>
              )}
              {memo.status === "failed" && (
                <Badge variant="destructive">失敗</Badge>
              )}
              <Badge variant="outline" className="text-xs">
                {OUTPUT_FORMAT_LABELS[memo.output_format]}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {preview && (
            <p className="mb-2 text-sm text-muted-foreground line-clamp-2">
              {preview}
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            {relativeTime(memo.created_at)}
            {memo.audio_duration && (
              <span className="ml-2">
                {Math.floor(memo.audio_duration / 60)}:{(memo.audio_duration % 60).toString().padStart(2, "0")}
              </span>
            )}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
