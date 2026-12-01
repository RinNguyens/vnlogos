// Na Hang · Lâm Bình line icon (Na Hang · Lâm Bình · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NaHangLamBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Na Hang · Lâm Bình". */
  title?: string;
};

/** Na Hang · Lâm Bình, Na Hang · Lâm Bình · Tuyên Quang. Line icon on the 24 px grid. */
export function NaHangLamBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Na Hang · Lâm Bình", ...props }: NaHangLamBinhIconProps) {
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
      <path d="M10.8 16c.4-4.4 1.2-9 2.8-11.4.8-1.2 2-1.2 2.6 0 1.4 2.6 2 7 2.4 11.4"/><path d="M3.6 16c.6-3 1.6-4.8 3-5.2 1-.2 1.8 2 2.2 5.2"/><path d="M2 16h20"/><path d="M4.4 19.2c2.4 1 6 1 8.4 0"/><path d="M15.4 19.8h4.4"/>
    </svg>
  );
}

export default NaHangLamBinhIcon;
