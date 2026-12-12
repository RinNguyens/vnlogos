// Kéo co Tày, Giáy line icon (Tả Van · Sa Pa · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KeoCoTaVanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Kéo co Tày, Giáy". */
  title?: string;
};

/** Kéo co Tày, Giáy, Tả Van · Sa Pa · Lào Cai. Line icon on the 24 px grid. */
export function KeoCoTaVanIcon({ size = 24, color, strokeWidth = 1.75, title = "Kéo co Tày, Giáy", ...props }: KeoCoTaVanIconProps) {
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
      <path d="M2.6 13.4c5.6 1.4 13.2 1.4 18.8 0"/><path d="M12 15V4"/><path d="M12 4.4l3 1.2-3 1.2"/><circle cx="3.4" cy="6.6" r="1.4"/><path d="M3.6 8.4 5.6 13.6 4 20.6"/><circle cx="20.6" cy="6.6" r="1.4"/><path d="M20.4 8.4l-2 5.2 1.6 7"/>
    </svg>
  );
}

export default KeoCoTaVanIcon;
