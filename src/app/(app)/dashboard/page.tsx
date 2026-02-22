import { getMemos, getTodayMemoCount } from "@/actions/memo";
import { isSubscribed } from "@/lib/supabase/queries";
import { Recorder } from "@/components/features/recorder";
import { MemoList } from "@/components/features/memo-list";
import { FREE_TIER } from "@/types/memo";

export default async function DashboardPage() {
  const [memos, todayCount, isPro] = await Promise.all([
    getMemos(),
    getTodayMemoCount(),
    isSubscribed(),
  ]);

  const remainingToday = isPro
    ? Infinity
    : Math.max(0, FREE_TIER.maxMemosPerDay - todayCount);

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center gap-6 py-6">
        <Recorder isPro={isPro} remainingToday={remainingToday} />
        {!isPro && (
          <p className="text-sm text-muted-foreground">
            本日の残り: {remainingToday} / {FREE_TIER.maxMemosPerDay} 回
            <a
              href="/#pricing"
              className="ml-2 text-primary hover:underline"
            >
              Proプランで無制限に →
            </a>
          </p>
        )}
      </div>
      <div>
        <h2 className="mb-4 text-lg font-semibold">最近のメモ</h2>
        <MemoList memos={memos} />
      </div>
    </div>
  );
}
