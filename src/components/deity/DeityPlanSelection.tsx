// src/components/deity/DeityPlanSelection.tsx
import React, { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { type Deity } from "@/lib/siteData";
import { getCheckoutUrl } from "@/lib/tracking";

// ── 第 2 期 2.5：綠界備註欄可複製範本（只給欄位，不寫範例內容）──
// 2.4（/pay 一段式）上線時，Pay.tsx 的常駐提示應共用此字串，避免兩邊寫法分叉。
export const REMARK_TEMPLATE = "祈福者姓名：＿＿／出生年月日：＿＿／祈願事項：＿＿";

export default function DeityPlanSelection({ d }: { d: Deity }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackedRef = useRef(false);
  const [copied, setCopied] = useState(false);

  // navigator.clipboard 在手機瀏覽器普遍可用（需安全上下文）；不支援或寫入被拒時不報錯，
  // 範本文字本身可長按選取複製。
  const clipboardSupported =
    typeof navigator !== "undefined" &&
    !!navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function";

  const copyTemplate = async () => {
    if (!clipboardSupported) return;
    try {
      await navigator.clipboard.writeText(REMARK_TEMPLATE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // 剪貼簿寫入被拒（例如權限）時不報錯，改由使用者長按文字選取複製。
    }
  };

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ── 滑入方案區時觸發 ViewPlans（建立再行銷池）──────────────────
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !trackedRef.current) {
          trackedRef.current = true;

          // FB Pixel — 自訂事件：進入方案區
          window.fbq?.("trackCustom", "ViewPlans", {
            content_name: d.name,
            content_ids: d.plans.map((p) => p.id),
            currency: "TWD",
          });

          // GA4
          window.gtag?.("event", "view_item_list", {
            item_list_name: d.name,
            items: d.plans.map((p) => ({
              item_id: p.id,
              item_name: `${d.name}-${p.name}`,
              price: p.price,
              currency: "TWD",
            })),
          });
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [d]);

  return (
    <section
      id="plans"
      ref={sectionRef}
      className="mx-auto max-w-6xl px-4 md:px-8 pt-8 md:pt-12 pb-12 md:pb-16 scroll-mt-24"
    >
      {/* 直覺導航 */}
      <Card className="mb-8 p-4 md:p-7 gold-border bg-card/70 paper-grain">
        <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-bold mb-4">直覺導航</div>
        <div className={`grid gap-4 ${d.plans.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {[...d.plans].sort((a, b) => a.price - b.price).map((p, index, arr) => {
            const label = index === 0 ? "溫柔安頓" : index === arr.length - 1 ? "深耕轉化" : "深切共鳴";
            const shortName = p.name.split(/[｜|：|:]/)[0].trim();
            return (
              <button key={p.id} onClick={() => scrollToId(`plan-${p.id}`)} className="block text-left h-full group">
                <Button
                  variant={p.hot ? "default" : "outline"}
                  className={`h-auto py-3 px-4 w-full gold-border flex items-center justify-between gap-3 ${p.hot ? "bg-primary/10 text-foreground" : ""}`}
                >
                  <div className="flex flex-col gap-1 items-start">
                    <span className="text-[10px] opacity-80 font-bold tracking-widest">{label}</span>
                    <span className="text-sm md:text-base font-bold tracking-widest leading-snug break-words">{shortName}</span>
                  </div>
                  {p.hot && <ArrowRight className="h-4 w-4 shrink-0 text-primary" />}
                </Button>
              </button>
            );
          })}
        </div>
      </Card>

      {/* 詳細方案卡片 */}
      <div className="grid gap-6 md:grid-cols-2">
        {[...d.plans].sort((a, b) => a.price - b.price).map((p) => (
          <Card
            key={p.id}
            id={`plan-${p.id}`}
            className="p-4 md:p-8 gold-border bg-card/70 paper-grain scroll-mt-28 flex flex-col justify-between transition-all duration-500 hover:border-primary/80"
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <div className="font-display text-2xl md:text-3xl">{p.name}</div>
                    {p.hot && (
                      <Badge className="bg-primary text-primary-foreground text-[10px] px-2 py-0.5 whitespace-nowrap">
                        系統推薦
                      </Badge>
                    )}
                  </div>
                  <div className="text-xs md:text-sm text-primary/80 font-bold">
                    精準對位：{p.suitableFor.join("、")}
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-bold mb-1">修復投資</div>
                  <div className="font-display text-3xl md:text-4xl text-primary">{p.price.toLocaleString()}</div>
                  <div className="mt-1 text-[10px] text-muted-foreground/60">
                    ≈ 每日 NT${Math.round(p.price / 30)} · 守護 30 天
                  </div>
                </div>
              </div>
              <p className="mt-5 readable text-muted-foreground text-sm md:text-base leading-relaxed">{p.blurb}</p>
              {p.details && p.details.length > 0 && (
                <ul className="mt-4 space-y-1.5">
                  {p.details.map((detail, i) => (
                    <li key={i} className="flex gap-2 text-xs text-muted-foreground/70">
                      <span className="text-primary/60 shrink-0">·</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* ── 付款 CTA ── */}
            <div className="mt-8 pt-6 border-t border-border/40 space-y-3">
              <a
                href={getCheckoutUrl(p.url)}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  if (typeof window === "undefined") return;

                  // ── GA4：begin_checkout ──────────────────────────────
                  window.gtag?.("event", "begin_checkout", {
                    currency: "TWD",
                    value: p.price,
                    items: [
                      {
                        item_id: p.id,
                        item_name: `${d.name}-${p.name}`,
                        price: p.price,
                        currency: "TWD",
                        quantity: 1,
                      },
                    ],
                  });

                  // ── FB Pixel：InitiateCheckout（補齊 content_ids）──
                  window.fbq?.("track", "InitiateCheckout", {
                    content_ids: [p.id],           // ✅ 再行銷比對關鍵
                    content_name: p.name,
                    content_type: "product",
                    value: p.price,
                    currency: "TWD",
                    num_items: 1,
                  });
                }}
                className="block w-full"
              >
                <Button className="h-14 w-full text-base font-bold tracking-[0.15em] uppercase gold-border bg-primary text-primary-foreground shadow-lg transition-all hover:scale-[1.02] active:scale-95">
                  確認護持 NT${p.price.toLocaleString()}，啟動造冊 <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </a>
              <div className="flex items-center justify-center gap-4 text-[10px] text-muted-foreground/50 tracking-wider">
                <span>🔒 256-bit SSL 加密</span>
                <span>·</span>
                <span>✓ 24h 內志工造冊回覆</span>
                <span>·</span>
                <span>綠界科技金流</span>
              </div>
              {/* ── 第 2 期 2.5：綠界備註欄說明＋可複製範本 ── */}
              <div className="rounded-lg border border-primary/20 bg-background/50 p-3 text-left">
                <p className="text-[11px] md:text-xs text-muted-foreground leading-relaxed">
                  點進綠界後只需填備註欄，不用註冊。
                </p>
                <p className="mt-2 text-[11px] md:text-xs text-foreground/80 leading-relaxed break-words select-all">
                  {REMARK_TEMPLATE}
                </p>
                {clipboardSupported ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={copyTemplate}
                    aria-live="polite"
                    className="mt-2 h-9 w-full text-xs font-bold tracking-widest"
                  >
                    {copied ? "已複製" : "複製範本"}
                  </Button>
                ) : (
                  <p className="mt-2 text-[11px] text-muted-foreground/70 leading-relaxed">
                    長按上方文字即可選取複製。
                  </p>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
