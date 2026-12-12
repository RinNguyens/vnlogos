// Lăng Mạc Cửu line icon (Núi Bình San · Hà Tiên · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangMacCuuHaTienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lăng Mạc Cửu". */
  title?: string;
};

/** Lăng Mạc Cửu, Núi Bình San · Hà Tiên · An Giang. Line icon on the 24 px grid. */
export function LangMacCuuHaTienIcon({ size = 24, color, strokeWidth = 1.75, title = "Lăng Mạc Cửu", ...props }: LangMacCuuHaTienIconProps) {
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
      <path d="M2 12C4.4 6.6 8.2 4 12 4s7.6 2.6 10 8"/><path d="M8 10.6c0-3.4 8-3.4 8 0"/><path d="M11 14h2M10.4 16.6h3.2M9.8 19.2h4.4"/><path d="M4.6 14v7M19.4 14v7"/><path d="M2 21.5h20"/>
    </svg>
  );
}

export default LangMacCuuHaTienIcon;
