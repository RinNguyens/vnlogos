// Láng Sen line icon (Tân Hưng · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangSenTanHungIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Láng Sen". */
  title?: string;
};

/** Láng Sen, Tân Hưng · Tây Ninh. Line icon on the 24 px grid. */
export function LangSenTanHungIcon({ size = 24, color, strokeWidth = 1.75, title = "Láng Sen", ...props }: LangSenTanHungIconProps) {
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
      <path d="M12 20v-7"/><path d="M12 13c-3-1-3.5-4.5-2.2-6.5.8 1.5 1.5 2.5 2.2 3 .7-.5 1.4-1.5 2.2-3 1.3 2 .8 5.5-2.2 6.5Z"/><path d="M2 18h20"/><path d="M3 21c1-2 4-2.5 6-1.2M21 21c-1-2-4-2.5-6-1.2"/><path d="M4 4v6M7 3v7M18 4v6"/>
    </svg>
  );
}

export default LangSenTanHungIcon;
