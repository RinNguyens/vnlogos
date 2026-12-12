// Song loan line icon (Đờn ca tài tử, cải lương · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SongLoanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Song loan". */
  title?: string;
};

/** Song loan, Đờn ca tài tử, cải lương · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function SongLoanIcon({ size = 24, color, strokeWidth = 1.75, title = "Song loan", ...props }: SongLoanIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      color={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={title}
      {...props}
    >
      <title>{title}</title>
      <path d="M3.3 15.4c0-1.2 3-2.2 6.6-2.2s6.6 1 6.6 2.2-3 2.2-6.6 2.2-6.6-1-6.6-2.2Z"/><path d="M3.3 15.4v2.4c0 1.2 3 2.2 6.6 2.2s6.6-1 6.6-2.2v-2.4"/><path d="M13.7 20.6h7l-6-13.2"/><circle cx="13.7" cy="5.4" r="1.9"/><path d="M11.1 10.4l.8 1M13.7 9.8v1.4M16.3 10.4l-.8 1"/>
    </svg>
  );
}

export default SongLoanIcon;
