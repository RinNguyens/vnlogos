// Món chay Tây Ninh line icon (Tây Ninh cũ · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MonChayTayNinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Món chay Tây Ninh". */
  title?: string;
};

/** Món chay Tây Ninh, Tây Ninh cũ · Tây Ninh. Line icon on the 24 px grid. */
export function MonChayTayNinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Món chay Tây Ninh", ...props }: MonChayTayNinhIconProps) {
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
      <circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="11.5" r="3.5"/><circle cx="6.8" cy="8" r="1.5"/><circle cx="17.3" cy="8" r="1.5"/><path d="M14.5 17.5c.5-2 4-2.2 4.5 0Z"/><path d="M5.5 15.5c1.5-1 3-1 4 0"/>
    </svg>
  );
}

export default MonChayTayNinhIcon;
