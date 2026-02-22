import { Mic } from "lucide-react";
import { MemoCard } from "@/components/features/memo-card";
import type { Memo } from "@/types/memo";

interface MemoListProps {
  memos: Memo[];
}

export function MemoList({ memos }: MemoListProps) {
  if (memos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-muted">
          <Mic className="size-6 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">
          まだメモがありません。
          <br />
          上のボタンから最初のメモを録音しましょう！
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {memos.map((memo) => (
        <MemoCard key={memo.id} memo={memo} />
      ))}
    </div>
  );
}
