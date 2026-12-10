import React, { useEffect, useState } from "react";
import { useLocation, Redirect } from "wouter";
import { Helmet } from "react-helmet-async";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

import { DEITY_BY_KEY } from "@/data/deities"; 
import type { DeityKey } from "@/lib/siteData";

import ogDeityImg from "@/assets/visuals/seo/image_w5504_h3072_page-deity-1.webp";
import pujaImg from "@/assets/visuals/testimonial-puja.png";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StickyCta from "@/components/StickyCta";
import FloatingFb from "@/components/FloatingFb";

import DeityHero from "../components/deity/DeityHero";
import DeityDiagnosis from "../components/deity/DeityDiagnosis";
import DeityRitualAndEvidence from "../components/deity/DeityRitualAndEvidence";
import DeityPlanSelection from "../components/deity/DeityPlanSelection";
import DeityFaqAndCrossSell from "../components/deity/DeityFaqAndCrossSell";

import type { Deity } from "@/lib/siteData";

// ── 顧客見證區塊（內嵌，不需要獨立檔案）──────────────────────────
function DeityTestimonials({ d }: { d: Deity }) {
  const [expanded, setExpanded] = useState(false);
  if (!d.testimonials || d.testimonials.length === 0) return null;

  // 預設收合：只顯示前 2 則，點按鈕再展開全部（純前端 state，不發追蹤事件）
  const visibleTestimonials = expanded ? d.testimonials : d.testimonials.slice(0, 2);

  return (
    <section className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="mb-8 text-center">
        <p className="text-xs font-bold tracking-[0.25em] text-primary uppercase mb-2">
          真實回饋
        </p>
        <h2 className="text-2xl md:text-3xl font-bold">
          參與者怎麼說
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          不是廣告詞，是參與者自己說的話
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleTestimonials.map((t, i) => (
          <Card
            key={i}
            className="p-5 flex flex-col gap-3 bg-white/[0.04] border border-white/10 hover:border-primary/30 transition-colors"
          >
            <Quote
              className="h-5 w-5 shrink-0"
              style={{ color: d.themeColor.accent, opacity: 0.6 }}
            />
            <p className="text-sm font-semibold text-foreground leading-snug">
              {t.title}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">
              {t.body}
            </p>
            <p
              className="text-xs font-medium mt-1"
              style={{ color: d.themeColor.accent, opacity: 0.75 }}
            >
              — {t.by}
            </p>
          </Card>
        ))}
      </div>

      {d.testimonials.length > 2 && (
        <div className="mt-8 text-center">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary/10"
          >
            {expanded ? "收合回饋" : `看更多回饋（共 ${d.testimonials.length} 則）`}
          </button>
        </div>
      )}

      {/* ── P1 真實見證區塊：法事現場照 + 用戶見證文 ── */}
      <div className="mt-10 mb-10 grid gap-5 md:grid-cols-[1fr_1.1fr] items-start">
        {/* 法事現場照片 */}
        <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-2xl">
          <img
            src={pujaImg}
            alt="黃財神祈福法會・滿願藏庫"
            className="w-full h-auto object-cover"
            loading="lazy"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <p className="text-xs text-white/80 tracking-widest uppercase font-bold">黃財神祈福法會・現場實況</p>
            <p className="text-[10px] text-white/50 mt-1">壇城莊嚴供養・喇嘛如法誦經・造冊信眾同沾法益</p>
          </div>
        </div>

        {/* 真實見證文 */}
        <div className="flex flex-col justify-center">
          <div className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold mb-4">真實見證</div>
          <blockquote className="space-y-4 text-muted-foreground readable text-sm md:text-base leading-relaxed">
            <p className="text-foreground/90 font-medium text-base md:text-lg leading-relaxed">
              「在參加法會之前，我正面臨著生活的低谷與事業的瓶頸。面對未來的迷茫，我常常在深夜感到焦慮，難以入眠。」
            </p>
            <p>
              法會結束後，我不再病急亂投醫，而是學會了理性規劃人生。我開始更專注於自己的工作。奇妙的是，當我的內心變得充實與篤定，生活和事業似乎也真的有了起色。
            </p>
            <p>
              我開始明白，真正的財富，不僅僅是物質上的豐盛，更是心靈的富足、智慧的開展。
            </p>
          </blockquote>
          <footer className="mt-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm shrink-0">林</div>
            <div>
              <div className="text-sm font-bold text-foreground">林小姐</div>
              <div className="text-[10px] text-muted-foreground tracking-wider">參與黃財神如意水供殊勝法會後</div>
            </div>
          </footer>
          <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20">
            <p className="text-xs text-muted-foreground leading-relaxed">
              <span className="text-primary font-bold">✦ 關於這份見證：</span>這是真實參與者在法會後自發撰寫的感謝信。我們不承諾每個人的體驗相同，但我們承諾每一道儀軌都如法如實完成。
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-muted-foreground">
          每個人的情況不同，這些回饋只代表個人經驗，不代表特定結果保證。
        </p>
        <button
          onClick={() => {
            const el = document.getElementById("plans");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
          style={{ color: d.themeColor.accent }}
        >
          看看適合你的方案 →
        </button>
      </div>
    </section>
  );
}

// ── 主頁面組件 ────────────────────────────────────────────────────
interface DeityPageProps {
  deityKey: DeityKey;
}

const DeityPage: React.FC<DeityPageProps> = ({ deityKey }) => {
  const [location] = useLocation();

  const d = deityKey ? DEITY_BY_KEY[deityKey] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  useEffect(() => {
    if (typeof window === "undefined" || !d) return;
    const timer = setTimeout(() => {
      window.fbq?.("track", "ViewContent", {
        content_ids: [d.key],
        content_name: d.name,
        content_type: "product",
        value: d.plans?.find((p) => p.hot)?.price ?? d.plans?.[0]?.price ?? 0,
        currency: "TWD",
      });
      window.gtag?.("event", "view_item", {
        currency: "TWD",
        value: d.plans?.find((p) => p.hot)?.price ?? 0,
        items: [{ item_id: d.key, item_name: d.name, item_category: d.primaryIntent }],
      });
    }, 800);
    return () => clearTimeout(timer);
  }, [d?.key]);

  if (!d) {
    return <Redirect to="/" replace />;
  }

  return (
    <div
      className="min-h-screen font-sans antialiased text-white selection:bg-white/20 transition-colors duration-700 ease-in-out"
      style={
        {
          backgroundColor: d.themeColor.bg,
          "--deity-accent": d.themeColor.accent,
        } as React.CSSProperties
      }
    >
      <Helmet>
        <title>{d.name}｜{d.primaryIntent}｜滿願藏庫</title>
        <meta name="description" content={`${d.heroKicker}。${d.promise.slice(0, 80)}…`} />
        <meta property="og:title" content={`${d.name}｜${d.primaryIntent}｜滿願藏庫`} />
        <meta property="og:description" content={d.heroKicker} />
        <meta property="og:image" content={ogDeityImg} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`https://zambala-tibetan.com.tw/deity/${d.key}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={ogDeityImg} />
      </Helmet>

      <SiteHeader />

      <main className="relative pb-24 overflow-x-hidden">
        <DeityHero d={d} />

        <div className="relative z-10 -mt-12 space-y-20 md:space-y-32">

          <section id="diagnosis" className="scroll-mt-32">
            <DeityDiagnosis d={d} />
          </section>

          <section id="evidence" className="scroll-mt-32">
            <DeityRitualAndEvidence d={d} />
          </section>

          {/* ✅ 方案提前：2 屏內可達方案區；見證後移並預設收合 */}
          <section id="plans" className="scroll-mt-32">
            <DeityPlanSelection d={d} />
          </section>

          <section id="testimonials" className="scroll-mt-32">
            <DeityTestimonials d={d} />
          </section>

          <section id="cross-sell" className="pb-20">
            <DeityFaqAndCrossSell d={d} />
          </section>

        </div>

        <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent z-50 pointer-events-none" />
      </main>

      <SiteFooter />
      <StickyCta />
      <FloatingFb />
    </div>
  );
};

export default DeityPage;