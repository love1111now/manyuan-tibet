import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { ArrowRight, Flag, Gem, Flame, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StickyCta from "@/components/StickyCta";
import FloatingFb from "@/components/FloatingFb";

const FESTIVALS = [
  {
    slug: "wind-horse",
    title: "風馬旗",
    subtitle: "祈願隨風而行・一季護持",
    description: "以藏地風馬旗傳統承接發願與回向，讓一份心願不只停留在一天，而有一季時間持續護持。",
    icon: Flag,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Prayer_flag.jpg",
  },
  {
    slug: "mani-stone",
    title: "瑪尼石",
    subtitle: "經咒入石・願心延續・一季護持",
    description: "以瑪尼石與經咒供養傳統承接祈願，將供養、發願與回向延續在一段完整的護持週期裡。",
    icon: Gem,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Mani_stone_pile_with_prayer_wheels_in_Tsechu_monastery%2C_Nangq%C3%AAn_county.jpg",
  },
  {
    slug: "butter-lamp-festival",
    title: "燃燈節",
    subtitle: "一盞燈明・一季光明護持",
    description: "以燃燈供養象徵智慧與光明，讓節日當下的一份願心，延續成一季祈願與回向。",
    icon: Flame,
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Butter_lamp_offering_to_the_Buddhas%2C_very_worn_and_lovely_brass_with_a_soft_feeling%2C_Mahabuddha_Temple%2C_also_know_as_%22temple_of_thousand_buddhas%22%2C_skikhar_style_buddhist_temple%2C_Kathmandu%2C_Nepal_%285108721032%29.jpg",
  },
] as const;

// ── 第 1 期 1.4：祭典 id 與 GA4 items（模組常數，與祭典細頁的 `festival-${slug}` 命名一致）──
const FESTIVAL_IDS = FESTIVALS.map((f) => `festival-${f.slug}`);
const FESTIVAL_ITEMS = FESTIVALS.map((f) => ({
  item_id: `festival-${f.slug}`,
  item_name: f.title,
  price: 6000,
  currency: "TWD",
}));

export default function SpecialFestivals() {

  // ── 第 1 期 1.4：祭典列表補 ViewContent＋ViewPlans（三項皆 NT$6,000／一季）。
  useEffect(() => {
    if (typeof window === "undefined") return;
    const timer = setTimeout(() => {
      window.fbq?.("track", "ViewContent", {
        content_ids: FESTIVAL_IDS,
        content_name: "特別祭典",
        content_type: "product",
        value: 6000,
        currency: "TWD",
      });
      window.gtag?.("event", "view_item", {
        currency: "TWD",
        value: 6000,
        items: FESTIVAL_ITEMS,
      });
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const plansViewRef = useRef<HTMLElement>(null);
  const plansTrackedRef = useRef(false);

  useEffect(() => {
    const el = plansViewRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !plansTrackedRef.current) {
          plansTrackedRef.current = true;
          window.fbq?.("trackCustom", "ViewPlans", {
            content_name: "特別祭典",
            content_ids: FESTIVAL_IDS,
            currency: "TWD",
          });
          window.gtag?.("event", "view_item_list", {
            item_list_name: "特別祭典",
            items: FESTIVAL_ITEMS,
          });
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>特別祭典｜一季護持・風馬旗・瑪尼石・燃燈節｜滿願藏庫</title>
        <meta
          name="description"
          content="滿願藏庫特別祭典：風馬旗、瑪尼石、燃燈節，三項特別祭典皆為 NT$6,000 一季護持，付款與登記於綠界完成。"
        />
        <link rel="canonical" href="https://zambala-tibetan.com.tw/special-festivals" />
      </Helmet>

      <SiteHeader />

      <main className="pb-24">
        <section className="relative overflow-hidden border-b">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
          <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28 text-center">
            <div className="mx-auto mb-10 max-w-5xl overflow-hidden rounded-3xl border border-primary/20 shadow-2xl shadow-black/20">
              <div className="relative">
                <img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Prayer_flag.jpg" alt="藏地風馬旗與祈願傳統" className="block aspect-[21/8] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-left md:p-8">
                  <p className="text-xs font-bold tracking-[0.3em] text-white/80">藏傳佛教文化・特別祭典</p>
                  <p className="mt-2 font-display text-2xl text-white md:text-4xl">三項法門・一季護持・首發限定</p>
                </div>
              </div>
            </div>
            <p className="text-xs font-bold tracking-[0.35em] text-primary uppercase">
              Special Festivals · 首發限定 18 席 · 一季護持
            </p>
            <h1 className="mt-4 font-display text-5xl md:text-7xl tracking-tight">
              特別祭典
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground text-base md:text-lg leading-relaxed">
              這不是大量開放的常態項目。首發三項特別祭典，每項僅開放 18 席，以一季為一期，將一份難得的發心、供養與回向，留給真正珍惜這份因緣的人。
            </p>

            <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> NT$6,000／一季</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> 付款與登記皆於綠界完成</span>
            </div>
          </div>
        </section>

        <section ref={plansViewRef} className="mx-auto max-w-6xl px-5 md:px-8 pt-14 md:pt-20">
          <div className="grid gap-6 md:grid-cols-3">
            {FESTIVALS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.slug}
                  href={`/special-festivals/${item.slug}`}
                  className="group block"
                >
                  <Card className="h-full overflow-hidden border-primary/20 bg-card/70 p-0 transition-all duration-500 hover:-translate-y-1 hover:border-primary/60 hover:bg-primary/5">
                    <div className="relative aspect-[4/3] overflow-hidden bg-black">
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                      <div className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="p-7 md:p-8">
                    <p className="text-[10px] font-bold tracking-[0.25em] text-primary uppercase">
                      首發 18 席 · NT$6,000／一季
                    </p>
                    <h2 className="mt-2 font-display text-3xl">{item.title}</h2>
                    <p className="mt-3 text-sm font-medium text-foreground/80">
                      {item.subtitle}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                    <div className="mt-8 flex items-center gap-2 text-sm font-bold text-primary">
                      進入專屬祭典頁
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>

          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center md:p-8">
            <p className="text-xs font-bold tracking-[0.25em] text-primary">首發限定・每項 18 席</p>
            <p className="mt-2 font-display text-xl md:text-2xl">一次 NT$6,000，一季護持</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              三項特別祭典首發各限 18 席。這份限定，不在於製造喧鬧，而是讓每一位參與者都知道：自己選擇的，是一段需要被珍惜的一季護持因緣。付款與登記資料填寫皆在綠界安全通道完成。
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pt-14 md:px-8 md:pt-20">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              ["01","選一項","風馬旗、瑪尼石或燃燈節，依你此刻最想承接的願心選擇。"],
              ["02","NT$6,000","每項皆為一期一季的特別祭典護持，讓一份發心有完整的時間延續與回向。"],
              ["03","最多五人","一筆登記最多五人，可以各自有願，共同參與同一期護持。"],
              ["04","綠界完成","付款與登記資料都在綠界完成，本站不另行收集登記資料。"],
            ].map(([no,title,body]) => (
              <article key={no} className="rounded-2xl border border-primary/15 bg-card/40 p-5">
                <span className="font-display text-4xl text-primary/30">{no}</span>
                <h2 className="mt-2 font-display text-xl">{title}</h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 pt-14 md:px-8 md:pt-20">
          <div className="rounded-3xl border border-primary/20 bg-card/50 p-7 md:p-10">
            <p className="text-xs font-bold tracking-[0.25em] text-primary">一席一願・五人同行</p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">最適合家人與親朋好友共同發心</h2>
            <p className="mt-5 text-sm leading-8 text-muted-foreground">
              一筆 NT$6,000 登記，最多五人共同參與。父母、夫妻、子女、手足或多年好友，都可以在同一期特別祭典裡各自有願、共同回向。
              付款與五人登記資料填寫皆於綠界完成，本站不另行收集姓名、生日或祈願資料。
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border/60 bg-background/30 p-4 text-sm">一家人：父母、夫妻、子女共同發心</div>
              <div className="rounded-2xl border border-border/60 bg-background/30 p-4 text-sm">親朋好友：各自有願，共同參與</div>
              <div className="rounded-2xl border border-border/60 bg-background/30 p-4 text-sm">一季護持：讓願心有時間延續</div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyCta />
      <FloatingFb />
    </div>
  );
}