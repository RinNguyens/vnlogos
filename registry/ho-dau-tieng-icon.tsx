// Hồ Dầu Tiếng line icon (Dương Minh Châu · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoDauTiengIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Dầu Tiếng". */
  title?: string;
};

/** Hồ Dầu Tiếng, Dương Minh Châu · Tây Ninh. Line icon on the 24 px grid. */
export function HoDauTiengIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Dầu Tiếng", ...props }: HoDauTiengIconProps) {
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
      <path d="M6 12c2-3 3.5-6.5 5.5-7.5 2 1 3.5 4.5 5.5 7.5"/><path d="M2 12h20"/><path d="M2 20l20-5"/><path d="M7 18.7v1.8M12 17.5v1.8M17 16.2V18"/>
    </svg>
  );
}

export default HoDauTiengIcon;
