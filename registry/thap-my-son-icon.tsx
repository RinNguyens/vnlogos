// Thánh địa Mỹ Sơn line icon (Duy Xuyên cũ · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapMySonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thánh địa Mỹ Sơn". */
  title?: string;
};

/** Thánh địa Mỹ Sơn, Duy Xuyên cũ · Đà Nẵng. Line icon on the 24 px grid. */
export function ThapMySonIcon({ size = 24, color, strokeWidth = 1.75, title = "Thánh địa Mỹ Sơn", ...props }: ThapMySonIconProps) {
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
      <path d="M2 21h20"/><path d="M7 21v-7h10v7"/><path d="M8.4 14v-2.6h7.2V14"/><path d="M9.6 11.4V9h4.8v2.4"/><path d="M10.6 9V7h2.8v2"/><path d="M12 7V4"/><path d="M10.4 21v-3l1.6-1.6 1.6 1.6v3"/><path d="M18.6 21v-3.4l1.4-1 1 1.6"/>
    </svg>
  );
}

export default ThapMySonIcon;
