import Link from "next/link";
import { siteConfig } from "@/config/site";

export function MarketingFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {siteConfig.legal.companyName}
        </p>
        <nav className="flex gap-4 text-sm text-muted-foreground">
          <Link href={siteConfig.legal.termsUrl} className="hover:text-foreground">
            利用規約
          </Link>
          <Link href={siteConfig.legal.privacyUrl} className="hover:text-foreground">
            プライバシーポリシー
          </Link>
          {siteConfig.links.x && (
            <a
              href={siteConfig.links.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              X / Twitter
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
