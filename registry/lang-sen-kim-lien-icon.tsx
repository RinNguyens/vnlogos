// Nhà tranh làng Sen line icon (Kim Liên, Nam Đàn · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangSenKimLienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà tranh làng Sen". */
  title?: string;
};

/** Nhà tranh làng Sen, Kim Liên, Nam Đàn · Nghệ An. Line icon on the 24 px grid. */
export function LangSenKimLienIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà tranh làng Sen", ...props }: LangSenKimLienIconProps) {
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
      <path d="M2.4 11.6c1.4-2 2.8-4.8 4.4-6h10.4c1.6 1.2 3 4 4.4 6Z"/><path d="M4.4 11.6V16h15.2v-4.4"/><path d="M8 16v-3M12 16v-3M16 16v-3"/><path d="M3 18.6h18c-.6 2.8-17.4 2.8-18 0Z"/><path d="M15.4 18.6v-2M15.4 16.6c-1-.8-1-2 0-3 1 1 1 2.2 0 3Z"/>
    </svg>
  );
}

export default LangSenKimLienIcon;
