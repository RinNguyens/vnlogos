// Vịt quay Lạng Sơn line icon (Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VitQuayLangSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Vịt quay Lạng Sơn". */
  title?: string;
};

/** Vịt quay Lạng Sơn, Lạng Sơn. Line icon on the 24 px grid. */
export function VitQuayLangSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Vịt quay Lạng Sơn", ...props }: VitQuayLangSonIconProps) {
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
      <path d="M2.4 18.4c3 2 16.2 2 19.2 0"/><path d="M5 16.8c-1-3.4 1.6-6.6 6-6.8 3.4-.2 6.2 1.4 6.8 4 .4 1.8-.6 3-2.6 3.2-3 .4-7.6.4-10.2-.4Z"/><path d="M17.8 14c1.6-.6 2.6-2 2.4-3.8-.2-1.4-1.4-1.6-1.8-.6-.4 1 .2 2-1 3.2"/><path d="M18.8 9.6l-1.4-.6 1.2 1.4"/>
    </svg>
  );
}

export default VitQuayLangSonIcon;
