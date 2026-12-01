// Dừa và kẹo dừa Bến Tre line icon (Mỏ Cày · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KeoDuaBenTreIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dừa và kẹo dừa Bến Tre". */
  title?: string;
};

/** Dừa và kẹo dừa Bến Tre, Mỏ Cày · Vĩnh Long. Line icon on the 24 px grid. */
export function KeoDuaBenTreIcon({ size = 24, color, strokeWidth = 1.75, title = "Dừa và kẹo dừa Bến Tre", ...props }: KeoDuaBenTreIconProps) {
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
      <path d="M5 20c1-5 3-9 6-13"/><path d="M11 7c-2-1.4-4.6-1.4-6.4 0M11 7c2-1.6 4.6-1.6 6.6-.4M11 7c-.6-2 0-3.6 1.4-4.6M11 7c-2.6.4-4 2-4.6 3.6M11 7c2.6 .4 4 2 4.6 3.4"/><rect x="13.4" y="15.4" width="6" height="3.6" rx="1.2"/><path d="M13.4 17.2l-2-1.4v2.8ZM19.4 17.2l2-1.4v2.8Z"/><path d="M2 21h20"/>
    </svg>
  );
}

export default KeoDuaBenTreIcon;
