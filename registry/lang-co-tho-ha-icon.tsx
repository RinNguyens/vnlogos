// Làng cổ Thổ Hà line icon (Vân Hà, Việt Yên · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangCoThoHaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Làng cổ Thổ Hà". */
  title?: string;
};

/** Làng cổ Thổ Hà, Vân Hà, Việt Yên · Bắc Ninh mới. Line icon on the 24 px grid. */
export function LangCoThoHaIcon({ size = 24, color, strokeWidth = 1.75, title = "Làng cổ Thổ Hà", ...props }: LangCoThoHaIconProps) {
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
      <path d="M6.8 20V9.6h10.4V20"/><path d="M10 20v-4.6a2 2 0 0 1 4 0V20"/><path d="M4.6 9.6c1.6 0 2.8-1 3.4-3h8c.6 2 1.8 3 3.4 3Z"/><path d="M2 20V13.6h4.8M17.2 13.6H22V20"/><path d="M2.8 17.4a1.2 1.2 0 0 1 2.4 0M18.8 17.4a1.2 1.2 0 0 1 2.4 0"/><path d="M1.6 20h20.8"/>
    </svg>
  );
}

export default LangCoThoHaIcon;
