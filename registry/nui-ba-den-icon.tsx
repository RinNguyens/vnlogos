// Núi Bà Đen line icon (Tây Ninh cũ · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NuiBaDenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Núi Bà Đen". */
  title?: string;
};

/** Núi Bà Đen, Tây Ninh cũ · Tây Ninh. Line icon on the 24 px grid. */
export function NuiBaDenIcon({ size = 24, color, strokeWidth = 1.75, title = "Núi Bà Đen", ...props }: NuiBaDenIconProps) {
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
      <path d="M5 19C8 15 9 7 12 4.5 15 7 16 15 19 19"/><path d="M7.5 11.5c2-.8 3.5.6 5 0s3-.8 4 .2"/><path d="M2 19h20"/><path d="M2 19c1.5-2 3-2.5 4.5-2M22 19c-1.5-2-3-2.5-4.5-2"/>
    </svg>
  );
}

export default NuiBaDenIcon;
