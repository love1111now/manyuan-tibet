// 手寫 SVG Facebook「f」標誌（lucide 風格描邊）。
// 不用 lucide 的 Facebook：本站曾因外部 Facebook 圖示造成 build 錯誤
//（見 Wallpaper.tsx 既有寫法），故沿用同一 inline SVG 路徑。
export default function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
