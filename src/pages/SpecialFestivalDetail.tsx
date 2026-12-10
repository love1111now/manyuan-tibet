import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Flag, Gem, Flame, ShieldCheck } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StickyCta from "@/components/StickyCta";
import FloatingFb from "@/components/FloatingFb";
import { getCheckoutUrl, trackEvent } from "@/lib/tracking";

function DocumentaryImage({ src, alt, className = "", priority = false, fit = "cover" }: { src: string; alt: string; className?: string; priority?: boolean; fit?: "cover" | "contain" }) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className={"block w-full " + (fit === "contain" ? "h-auto object-contain" : "h-full object-cover") + " transition duration-700 group-hover:scale-[1.015]"}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_35%,rgba(0,0,0,.28)_100%)]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.20] mix-blend-soft-light"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.78' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E\")" }}
      />
      <div className="pointer-events-none absolute inset-0 border border-white/10" />
    </div>
  );
}

const SPECIAL_FESTIVAL_CHECKOUT_URLS = {
  "wind-horse": "https://cart.cashier.ecpay.com.tw/qp/3gA9",
  "mani-stone": "https://cart.cashier.ecpay.com.tw/qp/3gBE",
  "butter-lamp-festival": "https://cart.cashier.ecpay.com.tw/qp/3gC5",
} as const;

const FESTIVALS = {
  "wind-horse": {
    title: "風馬旗",
    tibetan: "རླུང་རྟ་ · Lungta",
    kicker: "讓願心隨風而行",
    heroImage: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Prayer_flag.jpg",
    secondaryImage: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Tibetans_Prayer_Flag.jpg",
    documentaryImage: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Prayer_flags_at_Yamdrok_Tso_along_the_Friendship_Highway%2C_Tibet_on_19_May_2014_-_14244028133.jpg",
    powerText: "在藏傳佛教的脈絡裡，真正重要的從來不只是旗幟本身，而是經咒、發心、供養、修持與回向所共同形成的善業因緣。風馬旗讓願心有一個可被憶念的依止，也讓個人的一念延伸到更廣大的善願與回向。",
    suitable: ["為自己與家人祈願平安、順遂與善緣","正在面對人生轉折，希望以佛法因緣安定身心","希望為父母、伴侶、子女或重要親友共同發心","重視長期護持，而不只想做一次性祈福"],
    feedback: [["卡住的錢，真的回來了","原本兩筆拖超久的款項，在護持後兩週內陸續通知入帳。最有感的是——我不再一直焦慮錢，反而開始敢接更好的案子。","台中市 林小姐・自由工作者"],["那道卡關的牆，突然不見了","企劃卡了半年，一直被擋。護持後一週內過關。我不能說一定是因為這個，但那段時間確實一切變順了。","台北市 陳先生・行銷"],["不是問題消失，是我撐住了","最黑暗的時候沒有崩掉，反而慢慢穩回來。這種穩定感，是之前沒有的。","桃園市 郭先生・創業"]],
    subtitle: "讓祈願隨風而行，將善願延續為一季護持",
    icon: Flag,
    intro:
      "風馬旗是藏地極具代表性的祈願傳統。透過經咒、祈願與回向，將對自己、家人與眾生的善願寄託於風馬旗之中。這次特別祭典採一季護持的方式，讓祈願不只停留在一日，而是在一段較完整的時間裡持續累積善緣、發願與回向。",
    benefits: [
      "NT$6,000／一季護持",
      "以風馬旗祈願傳統為核心，持續發願與回向",
      "適合為自己、家人、事業與生活祈求平安順遂、善緣增長",
      "首發限定 18 席，讓每一份發心都被珍惜地承接與回向",
    ],
    process: [
      ["01", "發心登記", "在綠界完成 NT$6,000 登記，最多五人共同參與。"],
      ["02", "依願承接", "依所選法門的傳統與發心，承接供養、祈願與回向。"],
      ["03", "一季護持", "以一季作為一期，讓願心不只停留在登記當下。"],
      ["04", "回向延續", "將善願回向自己、家人與有緣眾生，回到日常繼續行善。"],
    ],
    sections: [
      ["什麼是「風馬」？", "Lungta 直譯為「風馬」。風馬通常位於旗幟中央，周圍可見三寶與其他吉祥象徵。這裡的「馬」不是世俗交通工具的單純意象，而是與活力、力量及善願傳遞相關的宗教象徵。"],
      ["一季護持的意義", "特別祭典不以一次性的祈願作為終點，而重視發心、持續與回向。以一季為一段護持週期，是希望讓信眾把一份願心安定下來，在較長的時間裡持續憶念善願、培植善緣。"],
      ["真正重要的是發心", "風馬旗不是用來向某位神明交換願望的物品。藏傳佛教的祈願傳統重視發心、善行、持誦、回向與利益眾生；旗幟隨風飄動所承載的，是這份修持與祈願的象徵。"],
    ],
  },
  "mani-stone": {
    title: "瑪尼石",
    tibetan: "མ་ཎི་རྡོ་ · Maṇi Stone",
    kicker: "一石承咒，一願長存",
    heroImage: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Mani_stone_pile_with_prayer_wheels_in_Tsechu_monastery%2C_Nangq%C3%AAn_county.jpg",
    secondaryImage: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Mantra_rocks_along_the_Manasarovar_pilgrimage_trail.jpg",
    documentaryImage: "https://commons.wikimedia.org/wiki/Special:Redirect/file/KailashMani_%28banner%29.jpg",
    powerText: "瑪尼石把原本看不見的願心，留在一個可以長久存在的載體之中。經咒不是裝飾文字，供養也不只是形式；當發心、供養、經咒與回向彼此相應，便形成提醒自己持續向善、培養慈悲與智慧的修持力量。",
    suitable: ["希望為自己與家人累積善緣、培養慈悲與智慧","對六字大明咒、觀世音菩薩法門有信心","希望為重要人生階段留下長期善願","想邀請家人或親友一起共同供養、共同回向"],
    feedback: [["卡住的錢，真的回來了","原本兩筆拖超久的款項，在護持後兩週內陸續通知入帳。最有感的是——我不再一直焦慮錢，反而開始敢接更好的案子。","台中市 林小姐・自由工作者"],["那道卡關的牆，突然不見了","企劃卡了半年，一直被擋。護持後一週內過關。我不能說一定是因為這個，但那段時間確實一切變順了。","台北市 陳先生・行銷"],["不是問題消失，是我撐住了","最黑暗的時候沒有崩掉，反而慢慢穩回來。這種穩定感，是之前沒有的。","桃園市 郭先生・創業"]],
    subtitle: "以經咒入石，以願心延續一季的深度護持",
    icon: Gem,
    intro:
      "瑪尼石是藏地及喜馬拉雅佛教文化中常見的石刻。石上經常刻有觀世音菩薩六字大明咒「唵嘛呢叭咪吽」，也可能刻有其他佛教經咒、偈頌、佛像或供養文字。這次特別祭典以一季護持為期，讓信眾以供養、發願與回向，將一份心願安住於持續的善緣之中。",
    benefits: [
      "NT$6,000／一季護持",
      "以瑪尼石、經咒與供養傳統承接祈願",
      "適合為自己與家人累積善緣、祈願平安與順遂",
      "首發限定 18 席，讓每一份願心都有一季時間持續回向",
    ],
    process: [
      ["01", "發心登記", "在綠界完成 NT$6,000 登記，最多五人共同參與。"],
      ["02", "經咒供養", "以瑪尼石與經咒傳統承接一份可長久安住的善願。"],
      ["03", "一季護持", "讓供養、發願與回向在一期時間中持續被憶念。"],
      ["04", "回向延續", "把對重要之人的善意，轉為持續的發心與回向。"],
    ],
    sections: [
      ["瑪尼石是什麼？", "瑪尼石並不只指刻有六字大明咒的石頭，也可泛指帶有經咒、佛教圖像或其他宗教文字的石刻。它們常被排列成瑪尼牆、石堆，或設置於村落、道路、寺院、山口等處。"],
      ["以石承咒，以願承心", "經咒刻於石上，是把佛法文字融入日常環境的一種宗教與文化表現。對參與者而言，更重要的是藉由供養與發願，提醒自己持續行善、培養慈悲，並將善願回向自己與有緣眾生。"],
      ["一季護持", "一份祈願若能持續，心也更容易安定。一季護持的安排，是讓信眾有一段完整的時間安住於自己的願心，不必只在特定一天匆匆祈求，而能把供養、發願與回向延續下去。"],
    ],
  },
  "butter-lamp-festival": {
    title: "燃燈節",
    tibetan: "དགའ་ལྡན་ལྔ་མཆོད་ · Ganden Ngamchö",
    kicker: "以一盞燈，供養智慧與光明",
    heroImage: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Butter_lamp_offering_to_the_Buddhas%2C_very_worn_and_lovely_brass_with_a_soft_feeling%2C_Mahabuddha_Temple%2C_also_know_as_%22temple_of_thousand_buddhas%22%2C_skikhar_style_buddhist_temple%2C_Kathmandu%2C_Nepal_%285108721032%29.jpg",
    secondaryImage: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Butterlamps_%2831190504713%29.jpg",
    documentaryImage: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Statue_of_Lord_Buddha%2C_with_painted_robes%2C_jewel_third_eye%2C_katags%2C_butter_lamp_offerings%2C_water_offerings%2C_flowers%2C_aura%2C_earth_touching_mudra%2C_Mahabuddha_Temple%2C_Patan%2C_Kathmandu%2C_Nepal_%282078310753%29.jpg",
    powerText: "供燈真正供養的不是佛需要光，而是我們以光明提醒自己向智慧靠近。當供燈與發心、布施、持誦、善行與回向相應，便成為一種強而有力的修持象徵：願破除無明，願智慧增長。",
    suitable: ["希望為自己與家人祈願光明、智慧與平安","正處於人生轉折，希望以供燈與善願安定自己的心","希望為父母、伴侶、孩子或重要親友共同發心","重視供燈、布施、回向與藏傳佛教節日因緣"],
    feedback: [["卡住的錢，真的回來了","原本兩筆拖超久的款項，在護持後兩週內陸續通知入帳。最有感的是——我不再一直焦慮錢，反而開始敢接更好的案子。","台中市 林小姐・自由工作者"],["那道卡關的牆，突然不見了","企劃卡了半年，一直被擋。護持後一週內過關。我不能說一定是因為這個，但那段時間確實一切變順了。","台北市 陳先生・行銷"],["不是問題消失，是我撐住了","最黑暗的時候沒有崩掉，反而慢慢穩回來。這種穩定感，是之前沒有的。","桃園市 郭先生・創業"]],
    subtitle: "一盞燈明一份願心，延續一季光明護持",
    icon: Flame,
    intro:
      "燃燈節（甘丹五供／甘丹阿曲）是藏傳佛教格魯派重要的年度宗教紀念儀式，於藏曆十月二十五日舉行，用以紀念宗喀巴大師示寂。燃燈與供燈是這項傳統的重要儀式之一；燈火也常被用來象徵智慧與光明。此次特別祭典以一季護持為期，讓一份供燈與發心不只停留在紀念日當下，而能延續為一段持續的祈願與回向。",
    benefits: [
      "NT$6,000／一季護持",
      "以燃燈供養象徵智慧、光明與善願",
      "適合為自己、家人與重要心願作長期祈願回向",
      "首發限定 18 席，讓一份光明願心持續陪伴一季日常",
    ],
    process: [
      ["01", "發心登記", "在綠界完成 NT$6,000 登記，最多五人共同參與。"],
      ["02", "供燈發願", "以燈供養象徵智慧與光明，安住自己的善願。"],
      ["03", "一季護持", "以一季作為一期，讓節日因緣延續到日常。"],
      ["04", "回向延續", "將供燈所代表的善願回向自己、家人與有緣眾生。"],
    ],
    sections: [
      ["燃燈節是什麼？", "燃燈節又稱「甘丹五供」或「甘丹阿曲」（Ganden Ngamchö），是藏傳佛教格魯派紀念宗喀巴大師示寂的重要宗教儀式，日期為藏曆十月二十五日。寺院與信眾會以供燈、誦經、供養等方式紀念與發願。"],
      ["供燈代表什麼？", "在藏傳佛教中，燈供常以光明象徵智慧，並以驅散黑暗來譬喻去除無明。供燈不是因為佛需要光，而是以供養培養恭敬、布施、發願與智慧的心。"],
      ["一季護持", "燃燈所象徵的不只是眼前的一盞燈，更是提醒自己守住願心、培養智慧與善念。以一季為一期的護持安排，讓這份願心有時間沉澱、持續與回向，將節日的殊勝因緣延續到日常生活之中。"],
    ],
  },
} as const;

type FestivalSlug = keyof typeof FESTIVALS;

export default function SpecialFestivalDetail({ slug }: { slug: string }) {
  const data = FESTIVALS[slug as FestivalSlug];

  if (!data) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Helmet>
          <title>找不到這個祭典｜滿願藏庫</title>
          <meta name="robots" content="noindex,nofollow" />
        </Helmet>
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-5 py-24 text-center">
          <h1 className="font-display text-4xl">找不到這個祭典</h1>
          <Link href="/special-festivals" className="mt-8 inline-flex items-center gap-2 text-primary">
            <ArrowLeft className="h-4 w-4" /> 返回特別祭典
          </Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const Icon = data.icon;
  // ── 第 3 期 3.1：祭典結帳連結經 getCheckoutUrl 附加已保存的歸因參數 ──
  const checkoutUrl = getCheckoutUrl(SPECIAL_FESTIVAL_CHECKOUT_URLS[slug as FestivalSlug]);
  // ── 第 1 期 1.2：祭典「立即登記」補 InitiateCheckout（原先完全漏計）──
  const handleFestivalCheckout = () => {
    trackEvent("begin_checkout", {
      currency: "TWD",
      value: 6000,
      content_ids: [`festival-${slug}`],
      content_name: data.title,
      content_type: "product",
      num_items: 1,
      items: [
        {
          item_id: `festival-${slug}`,
          item_name: data.title,
          price: 6000,
          currency: "TWD",
          quantity: 1,
        },
      ],
    });
  };

  // ── 第 1 期 1.4：祭典細頁補 ViewContent（比照 Deity.tsx，載入後 800ms）。
  useEffect(() => {
    if (typeof window === "undefined") return;
    const timer = setTimeout(() => {
      window.fbq?.("track", "ViewContent", {
        content_ids: [`festival-${slug}`],
        content_name: data.title,
        content_type: "product",
        value: 6000,
        currency: "TWD",
      });
      window.gtag?.("event", "view_item", {
        currency: "TWD",
        value: 6000,
        items: [
          {
            item_id: `festival-${slug}`,
            item_name: data.title,
            price: 6000,
            currency: "TWD",
          },
        ],
      });
    }, 800);
    return () => clearTimeout(timer);
  }, [slug]);

  // ── 第 1 期 1.4：祭典細頁補 ViewPlans（價格卡進入視窗 20% 時觸發，一頁一次）。
  // 註：ref 掛在 div 上，型別用 HTMLDivElement（方案原文寫 HTMLElement，tsc 會報錯，故修正）。
  const plansViewRef = useRef<HTMLDivElement>(null);
  const plansTrackedRef = useRef(false);

  useEffect(() => {
    const el = plansViewRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !plansTrackedRef.current) {
          plansTrackedRef.current = true;
          window.fbq?.("trackCustom", "ViewPlans", {
            content_name: data.title,
            content_ids: [`festival-${slug}`],
            currency: "TWD",
          });
          window.gtag?.("event", "view_item_list", {
            item_list_name: data.title,
            items: [
              {
                item_id: `festival-${slug}`,
                item_name: data.title,
                price: 6000,
                currency: "TWD",
              },
            ],
          });
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [slug]);


  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{data.title}｜一季護持・特別祭典｜滿願藏庫</title>
        <meta name="description" content={data.intro} />
        <link rel="canonical" href={"https://zambala-tibetan.com.tw/special-festivals/" + slug} />
      </Helmet>

      <SiteHeader />

      <main className="pb-24">
        <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/10 via-background to-background">
          <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-20">
            <Link href="/special-festivals" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
              <ArrowLeft className="h-4 w-4" /> 特別祭典
            </Link>

            <div className="mt-10 flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                <Icon className="h-8 w-8" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.3em] text-primary uppercase">Special Festival · 首發限定 18 席 · 一季護持</p>
                <h1 className="mt-1 font-display text-4xl md:text-6xl">{data.title}</h1>
              </div>
            </div>

            <p className="mt-4 text-sm tracking-wide text-primary">{data.tibetan}</p>
            <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm leading-7 text-foreground/80"><strong className="text-primary">一筆登記，最多五人共同參與。</strong> 最適合家人、夫妻、父母子女、兄弟姊妹與親朋好友一起發心；每位可各自有願，共同參與同一期護持。</div>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm font-semibold text-primary"><span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">首發限定 18 席</span><span className="rounded-full border border-primary/20 px-4 py-1.5">NT$6,000／一季護持</span></div>
            <p className="mt-4 text-lg font-semibold text-primary">{data.kicker}</p>
            <p className="mt-2 text-lg text-foreground/80">{data.subtitle}</p>
            <p className="mt-6 max-w-3xl text-base md:text-lg leading-loose text-muted-foreground">{data.intro}</p>
            <div className="mt-8 overflow-hidden rounded-3xl border border-primary/20 bg-black/30 shadow-2xl shadow-black/20"><div className="relative"><DocumentaryImage src={data.heroImage} alt={`${data.title}・特別祭典主視覺`} className="bg-black" fit="contain" priority /><div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" /><div className="absolute bottom-0 left-0 right-0 p-5 md:p-8"><p className="text-xs font-bold tracking-[0.28em] text-primary-foreground/80">藏傳佛教文化・特別祭典</p><p className="mt-2 font-display text-2xl text-white md:text-4xl">{data.kicker}</p></div></div></div>

            <div ref={plansViewRef} className="mt-10 overflow-hidden rounded-2xl border border-primary/30 bg-card/70 shadow-lg">
              <div className="flex flex-col md:flex-row">
                <div className="relative flex min-h-40 items-center justify-center border-b border-primary/20 bg-primary/5 px-8 py-7 md:w-56 md:border-b-0 md:border-r">
                  <div className="absolute inset-5 rounded-full border border-primary/15" />
                  <div className="absolute inset-8 rounded-full border border-primary/10" />
                  <div className="relative text-center">
                    <p className="text-[10px] font-bold tracking-[0.35em] text-primary">首發席次</p>
                    <p className="mt-1 font-display text-6xl leading-none text-primary">18</p>
                    <p className="mt-2 text-xs font-semibold tracking-[0.3em] text-foreground/70">席・圓滿即止</p>
                  </div>
                </div>
                <div className="flex-1 p-6 md:p-8">
                  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-xs font-bold tracking-[0.25em] text-primary">首發限定・一季護持</p>
                      <p className="mt-2 font-display text-3xl md:text-4xl">NT$6,000</p>
                      <p className="mt-2 text-sm text-muted-foreground">一席一願｜一季為一期的專屬護持安排</p>
                    </div>
                    <div className="md:w-64">
                      <a href={checkoutUrl} target="_blank" rel="noreferrer" onClick={handleFestivalCheckout} className="flex w-full items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                        NT$6,000｜立即登記
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-3 border-t border-border/50 pt-5 sm:grid-cols-2">
                    {data.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-xl border border-primary/15 bg-primary/5 px-4 py-3 text-sm leading-relaxed text-foreground/80">
                    <span className="font-semibold text-primary">為何首發僅 18 席？</span> 首發特別祭典希望保留一份難得與莊重，因此本期每一項僅開放 18 席；「圓滿即止」，不以大量登記為目的，而是珍惜每一位真正願意把願心交付於此的人。
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-muted-foreground/80">
                    付款與登記資料填寫皆於綠界安全通道完成；本站不另行收集登記資料。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pt-14 md:px-8 md:pt-20">
          <div className="mb-12 grid gap-8 rounded-3xl border border-primary/15 bg-primary/5 p-6 md:grid-cols-[.85fr_1.15fr] md:p-10 md:items-center"><DocumentaryImage src={data.secondaryImage} alt={data.title + "法門文化"} className="aspect-[4/3] rounded-2xl" /><div><p className="text-xs font-bold tracking-[0.25em] text-primary">藏傳法門的力量</p><h2 className="mt-2 font-display text-3xl md:text-4xl">{data.kicker}</h2><p className="mt-4 text-sm leading-8 text-muted-foreground">{data.powerText}</p><div className="mt-5 rounded-xl border border-primary/15 bg-background/30 p-4 text-sm leading-7 text-foreground/80">力量不等於世俗保證；真正值得珍惜的是傳承、發心、儀軌、供養、持誦與回向彼此相應。</div></div></div>
          <div className="space-y-10">
            {data.sections.map(([title, body]) => (
              <article key={title} className="border-b border-border/50 pb-10">
                <h2 className="font-display text-2xl md:text-3xl text-foreground">{title}</h2>
                <p className="mt-4 text-base leading-loose text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <div className="mb-7">
              <p className="text-xs font-bold tracking-[0.25em] text-primary">一季護持・四個階段</p>
              <h2 className="mt-2 font-display text-2xl md:text-3xl">從發心，到回向</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">特別祭典不是單純購買一項物件，而是一段以發心、供養、祈願與回向為核心的參與歷程。</p>
            </div>
            <div className="grid gap-4 md:grid-cols-4">
              {data.process.map(([no,title,body]) => (
                <article key={no} className="relative rounded-2xl border border-primary/15 bg-card/50 p-5">
                  <span className="font-display text-4xl text-primary/30">{no}</span>
                  <h3 className="mt-3 font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{body}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <div className="mb-7">
              <p className="text-xs font-bold tracking-[0.25em] text-primary">文化影像 · 傳統脈絡</p>
              <h2 className="mt-2 font-display text-2xl md:text-3xl">看見傳統如何走進日常</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">透過真實佛教文化影像，認識這項傳統在寺院、道路、山口與日常生活中的樣貌，也更容易理解這份供養與發心所承載的文化脈絡。</p>
            </div>
            <div className="grid gap-5 md:grid-cols-[1.35fr_.65fr]">
              <DocumentaryImage src={data.documentaryImage} alt={data.title + "文化影像"} className="min-h-[260px] rounded-2xl md:min-h-[420px]" />
              <div className="flex flex-col justify-end rounded-2xl border border-primary/15 bg-card/40 p-6">
                <p className="text-xs font-bold tracking-[0.2em] text-primary">藏傳佛教文化</p>
                <p className="mt-3 font-display text-xl">風、石、火與時間，留下傳統的痕跡</p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">這些影像不是法事效果的證明，而是協助理解傳統實際存在於寺院、道路、山口與日常生活中的樣貌。</p>
              </div>
            </div>
          </div>

          <div className="mt-14 rounded-3xl border border-primary/15 bg-card/40 p-6 md:p-8">
            <p className="text-xs font-bold tracking-[0.25em] text-primary">參與前先知道</p>
            <h2 className="mt-2 font-display text-2xl md:text-3xl">三個最常見的問題</h2>
            <div className="mt-6 divide-y divide-border/50">
              <details className="py-4" open>
                <summary className="cursor-pointer list-none pr-8 font-semibold">NT$6,000 是一次付款嗎？</summary>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">是。每一席 NT$6,000，對應一期一季的護持；付款與登記資料填寫皆在綠界完成。</p>
              </details>
              <details className="py-4">
                <summary className="cursor-pointer list-none pr-8 font-semibold">一筆登記可以幾個人？</summary>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">最多五人。適合父母、夫妻、子女、手足或親朋好友共同參與；每位可以有自己的發心。</p>
              </details>
              <details className="py-4">
                <summary className="cursor-pointer list-none pr-8 font-semibold">參與後是否保證特定結果？</summary>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">不保證世俗結果。這裡重視的是發心、供養、儀軌與回向；個人回饋只能作為經驗分享，不應視為結果承諾。</p>
              </details>
            </div>
          </div>

          <div className="mt-14 rounded-2xl border border-primary/15 bg-card/40 p-6 md:p-8"><p className="text-xs font-bold tracking-[0.25em] text-primary">適合誰</p><h2 className="mt-2 font-display text-2xl md:text-3xl">如果你正在為這些事發心</h2><div className="mt-5 grid gap-3 md:grid-cols-2">{data.suitable.map(item => <div key={item} className="rounded-xl border border-border/60 bg-background/30 px-4 py-3 text-sm text-muted-foreground">✓ {item}</div>)}</div></div>

          <div className="mt-14"><div className="mb-7 text-center"><p className="text-xs font-bold tracking-[0.25em] text-primary">發心回饋</p><h2 className="mt-2 font-display text-2xl md:text-3xl">一季護持，讓願心有時間沉澱</h2><p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">以下為滿願藏庫既有的真實參與回饋。這些文字是真實分享，但不將個人經驗解讀為任何特定祭典的效果保證。</p></div><div className="grid gap-4 md:grid-cols-3">{data.feedback.map(([title,body,by]) => <article key={title} className="rounded-2xl border border-border/60 bg-card/40 p-5"><p className="text-sm font-bold text-primary">{title}</p><p className="mt-3 text-sm leading-7 text-muted-foreground">{body}</p><p className="mt-4 border-t border-border/50 pt-3 text-[10px] text-primary/70">— {by}</p></article>)}</div></div>

          <div className="mt-14 rounded-3xl border border-primary/15 bg-card/30 p-6 md:p-10"><div className="mb-7"><p className="text-xs font-bold tracking-[0.25em] text-primary">參與須知</p><h2 className="mt-2 font-display text-2xl md:text-3xl">登記前，你需要知道</h2></div><div className="grid gap-4 md:grid-cols-2"><div className="rounded-2xl border border-border/60 p-5"><p className="font-bold">一筆可以幾個人？</p><p className="mt-2 text-sm leading-7 text-muted-foreground">每筆 NT$6,000 登記最多五人共同參與，適合家人或親朋好友一起發心。</p></div><div className="rounded-2xl border border-border/60 p-5"><p className="font-bold">在哪裡完成資料？</p><p className="mt-2 text-sm leading-7 text-muted-foreground">付款與登記資料填寫皆於綠界完成，本站不另設姓名、生日或祈願資料表單。</p></div><div className="rounded-2xl border border-border/60 p-5"><p className="font-bold">18 席代表什麼？</p><p className="mt-2 text-sm leading-7 text-muted-foreground">本次首發每一項開放 18 席，採「圓滿即止」的方式，不以大量登記為主要目的。</p></div><div className="rounded-2xl border border-border/60 p-5"><p className="font-bold">一季護持是什麼？</p><p className="mt-2 text-sm leading-7 text-muted-foreground">以一季作為一期的護持安排，讓發心、供養、儀軌與回向有一段完整時間延續；並非對世俗結果的保證。</p></div></div></div>

          <div className="mt-16 rounded-3xl border border-primary/20 bg-primary/5 p-7 text-center md:p-10">
            <p className="text-xs font-bold tracking-[0.25em] text-primary">首發 18 席・一份心願・一季護持</p>
            <h2 className="mt-3 font-display text-2xl md:text-3xl">不是每一次發心，都有這樣的因緣</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              首發每項僅 18 席，NT$6,000 一次完成登記與一季護持。願真正珍惜這份因緣的人，能在一季之中持續被憶念、被回向，也讓自己在日常裡持續與善法相應。
            </p>
            <a href={checkoutUrl} target="_blank" rel="noreferrer" onClick={handleFestivalCheckout} className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3 text-sm font-bold text-primary-foreground shadow-lg transition hover:opacity-90">
              NT$6,000｜立即登記
              <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-4 text-xs text-muted-foreground/80">付款與登記皆於綠界完成</p>
          </div>

          <div className="mt-10">
            <Link href="/special-festivals" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary">
              <ArrowLeft className="h-4 w-4" /> 返回特別祭典
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyCta />
      <FloatingFb />
    </div>
  );
}