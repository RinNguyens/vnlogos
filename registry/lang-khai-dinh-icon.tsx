// Lăng Khải Định line icon (Hương Thuỷ cũ · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangKhaiDinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lăng Khải Định". */
  title?: string;
};

/** Lăng Khải Định, Hương Thuỷ cũ · Huế. Line icon on the 24 px grid. */
export function LangKhaiDinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Lăng Khải Định", ...props }: LangKhaiDinhIconProps) {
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
      <path d="M2 21h20"/><path d="M4 21v-3h16v3"/><path d="M6.4 18v-3h11.2v3"/><path d="M8.6 15v-3h6.8v3"/><path d="M10.6 21l.6-9M13.4 21l-.6-9"/><path d="M8.4 12V9h7.2v3"/><path d="M6.8 9c1.4 0 2.4-.8 2.8-2h4.8c.4 1.2 1.4 2 2.8 2Z"/><path d="M11 7V5h2v2"/>
    </svg>
  );
}

export default LangKhaiDinhIcon;
