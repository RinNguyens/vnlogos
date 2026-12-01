// Lăng các vua Trần line icon (Tiến Đức, Hưng Hà cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangVuaTranThaiBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lăng các vua Trần". */
  title?: string;
};

/** Lăng các vua Trần, Tiến Đức, Hưng Hà cũ · Hưng Yên. Line icon on the 24 px grid. */
export function LangVuaTranThaiBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Lăng các vua Trần", ...props }: LangVuaTranThaiBinhIconProps) {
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
      <path d="M2 13c.4-3.4 6-3.4 6.4 0M8 13c.4-5 7.6-5 8 0M15.6 13c.4-3.4 6-3.4 6.4 0"/><path d="M2 13h20"/><path d="M3.4 16.4h4M16.6 16.4h4M2.6 19.4h3.4M18 19.4h3.4"/><path d="M10 21v-4.6M14 21v-4.6M9 16.2h2M13 16.2h2"/><path d="M7.4 21h9.2"/>
    </svg>
  );
}

export default LangVuaTranThaiBinhIcon;
