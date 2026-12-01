// Vườn chim Bạc Liêu line icon (Nhà Mát · Bạc Liêu · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VuonChimBacLieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Vườn chim Bạc Liêu". */
  title?: string;
};

/** Vườn chim Bạc Liêu, Nhà Mát · Bạc Liêu · Cà Mau. Line icon on the 24 px grid. */
export function VuonChimBacLieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Vườn chim Bạc Liêu", ...props }: VuonChimBacLieuIconProps) {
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
      <path d="M12 21V10"/><path d="M12 10 6 12M12 10l6 2M12 10 8 6M12 10l4-4"/><path d="M3 21h18"/><path d="M3 5l1.6 1.2L6.2 5M16 3l1.4 1 1.4-1M19 7l1.2 1 1.2-1"/>
    </svg>
  );
}

export default VuonChimBacLieuIcon;
