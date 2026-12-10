import { useLocation } from "wouter";
import { SITE } from "@/lib/siteData";
import FacebookIcon from "@/components/FacebookIcon";

// 粉絲團方案 1：浮動粉專鈕
// - 圖示改為 FB 標誌（inline SVG；本站 lucide 曾因外部 Facebook 圖示造成 build 錯誤，
//   見 Wallpaper.tsx 既有 FacebookIcon，故沿用同一寫法，不用 lucide 的 Facebook）。
// - 與 StickyCta 右下角兩顆圓鈕整併為同一欄、同一間距，不再重疊遮擋：
//   StickyCta 非結帳頁的右下角欄位為 bottom-6（24px）+ 兩顆 48px 鈕 + 12px 間距，
//   頂緣在 132px；本鈕手機版置於 bottom-[144px]，留 12px 間距；
//   兩者皆加 pb-[env(safe-area-inset-bottom)]，瀏海機的間距才一致。
// - 本尊頁／祭典細頁的 StickyCta 是底部滿版結帳列（頂緣約 72-80px），
//   本鈕維持 bottom-[88px]，在其上方、不遮擋結帳鈕。
// - 第 2 期 2.6：首頁 StickyCta 右下角欄位多了一顆 48px 價格型 CTA，欄位頂緣上移到 192px，
//   本鈕在首頁改置於 bottom-[204px]，留 12px 間距；其餘非結帳頁維持 bottom-[144px]。
// - 桌面版（md+）StickyCta 右下角欄位／結帳列皆隱藏，本鈕回到 bottom-6。
export default function FloatingFb() {
  const [location] = useLocation();
  const hasCheckoutBar =
    location.startsWith("/deity/") || location.startsWith("/special-festivals/");
  const isHome = location === "/";
  const bottomClass = hasCheckoutBar
    ? "bottom-[88px]"
    : isHome
      ? "bottom-[204px]"
      : "bottom-[144px]";

  return (
    <a
      href={SITE.fb}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed right-4 ${bottomClass} md:bottom-6 z-40 pb-[env(safe-area-inset-bottom)]`}
      aria-label="前往 Facebook 粉絲團"
    >
      <div className="h-12 w-12 rounded-2xl gold-border bg-card grid place-items-center hover:bg-accent/40 transition-colors">
        <FacebookIcon className="h-5 w-5 text-[#0866FF]" />
      </div>
    </a>
  );
}
