import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/siteData";
import FacebookIcon from "@/components/FacebookIcon";

const nav = [
  { href: "/", label: "首頁" },
  { href: "/pay", label: "法事登記" },
  { href: "/proof", label: "回饋文" },
  { href: "/sutra", label: "經典依據" },
  { href: "/special-festivals", label: "特別祭典" },
] as const;

export default function SiteHeader() {
  const [loc] = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/75 backdrop-blur supports-[backdrop-filter]:bg-background/55">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl tracking-wide">{SITE.name}</span>
          <span className="hidden sm:inline text-xs text-muted-foreground tracking-[0.28em] uppercase">
            Ritual registration
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "px-3 py-2 text-sm rounded-md hover:bg-accent/40 transition-colors",
                loc === n.href ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.fb}
            target="_blank"
            rel="noreferrer"
            aria-label="前往 Facebook 粉絲團「滿願藏庫」"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-primary/30 bg-background/60 text-[#0866FF] hover:bg-accent/40 transition-colors"
          >
            <FacebookIcon className="h-5 w-5" />
          </a>
          <Link href="/pay">
            <Button className="h-10 px-4 font-bold tracking-[0.2em] uppercase gold-border">
              立即登記
            </Button>
          </Link>
        </div>
      </div>

      <div className="md:hidden border-t">
        <div className="mx-auto max-w-6xl px-2 py-2 flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "min-w-[76px] shrink-0 py-2 text-center text-[11px] whitespace-nowrap rounded-md font-medium transition-colors",
                n.href === "/pay"
                  ? loc === n.href
                    ? "bg-primary text-primary-foreground font-bold"
                    : "bg-primary/15 text-primary font-bold hover:bg-primary/25"
                  : loc === n.href
                  ? "bg-accent/40 text-foreground"
                  : "text-muted-foreground hover:bg-accent/30"
              )}
            >
              {n.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
