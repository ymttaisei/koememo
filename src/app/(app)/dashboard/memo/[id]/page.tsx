import { notFound } from "next/navigation";
import { getMemo } from "@/actions/memo";
import { MemoDetail } from "@/components/features/memo-detail";

export default async function MemoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const memo = await getMemo(id);

  if (!memo) notFound();

  return <MemoDetail memo={memo} />;
}
