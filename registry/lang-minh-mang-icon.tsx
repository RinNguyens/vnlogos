// Lăng Minh Mạng line icon (Hương Trà cũ · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangMinhMangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lăng Minh Mạng". */
  title?: string;
};

/** Lăng Minh Mạng, Hương Trà cũ · Huế. Line icon on the 24 px grid. */
export function LangMinhMangIcon({ size = 24, color, strokeWidth = 1.75, title = "Lăng Minh Mạng", ...props }: LangMinhMangIconProps) {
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
      <path d="M2 15h20"/><path d="M5 15l2-2.4h10l2 2.4"/><path d="M8.6 12.6V9.4h6.8v3.2"/><path d="M6.4 9.4c1.4 0 2.4-.8 2.8-2h5.6c.4 1.2 1.4 2 2.8 2Z"/><path d="M10.2 7.4V5.6h3.6v1.8"/><path d="M8.8 5.6c1 0 1.6-.6 2-1.4h2.4c.4.8 1 1.4 2 1.4Z"/><path d="M4 18.4h4M10 18.4h4M16 18.4h4"/><path d="M7 21h3M14 21h3"/>
    </svg>
  );
}

export default LangMinhMangIcon;
