import Link from "next/link";
import { Mic } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-bold text-lg">
      <div className="flex size-7 items-center justify-center rounded-lg bg-rose-500 text-white">
        <Mic className="size-4" />
      </div>
      <span>{siteConfig.name}</span>
    </Link>
  );
}
