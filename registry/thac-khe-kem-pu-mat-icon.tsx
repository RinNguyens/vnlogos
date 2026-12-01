// Thác Khe Kèm · Pù Mát line icon (Pù Mát, Con Cuông · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThacKheKemPuMatIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thác Khe Kèm · Pù Mát". */
  title?: string;
};

/** Thác Khe Kèm · Pù Mát, Pù Mát, Con Cuông · Nghệ An. Line icon on the 24 px grid. */
export function ThacKheKemPuMatIcon({ size = 24, color, strokeWidth = 1.75, title = "Thác Khe Kèm · Pù Mát", ...props }: ThacKheKemPuMatIconProps) {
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
      <path d="M2 21V7.6c2-1.6 4.4-1.6 6 0V21"/><path d="M22 21V6.6c-2-1.6-4.4-1.6-6 0V21"/><path d="M10 3.4c.4 4.4-.2 9 0 13.6M14 3.4c-.4 4.4.2 9 0 13.6"/><path d="M7.4 19c1.2-1.6 8-1.6 9.2 0-.8 2-8.4 2-9.2 0Z"/>
    </svg>
  );
}

export default ThacKheKemPuMatIcon;
