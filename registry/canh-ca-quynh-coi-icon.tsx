// Canh cá Quỳnh Côi line icon (Quỳnh Côi, Quỳnh Phụ cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CanhCaQuynhCoiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Canh cá Quỳnh Côi". */
  title?: string;
};

/** Canh cá Quỳnh Côi, Quỳnh Côi, Quỳnh Phụ cũ · Hưng Yên. Line icon on the 24 px grid. */
export function CanhCaQuynhCoiIcon({ size = 24, color, strokeWidth = 1.75, title = "Canh cá Quỳnh Côi", ...props }: CanhCaQuynhCoiIconProps) {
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
      <path d="M3 11h18c0 4.4-4 7.6-9 7.6S3 15.4 3 11Z"/><path d="M9.4 18.4l.5 2.2h4.2l.5-2.2"/><path d="M3.6 10.6c-.8-2 .6-3.8 2.6-3.2l1.8 3.2"/><path d="M17 10.8l2.6-3.6 1.4 1.4-1 1 1.6 1.2"/><path d="M10.4 6.6c-.8-1 .8-1.6 0-2.8M14 6.6c-.8-1 .8-1.6 0-2.8"/>
    </svg>
  );
}

export default CanhCaQuynhCoiIcon;
