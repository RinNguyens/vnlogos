// Chùa Hương line icon (Mỹ Đức · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaHuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Hương". */
  title?: string;
};

/** Chùa Hương, Mỹ Đức · Hà Nội. Line icon on the 24 px grid. */
export function ChuaHuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Hương", ...props }: ChuaHuongIconProps) {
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
      <path d="M2 15c1-3.6 2.6-6 4.4-6 1.2 0 2 1 2.6 2.4.8-4 2.6-7.2 5-7.2 3.2 0 5.6 4.4 8 10.8"/><path d="M12.4 11.6v-.8a1.8 1.8 0 0 1 3.6 0v.8Z"/><path d="M4.6 18.4c4.8 1.4 10 1.4 14.8 0l-1.4 2.4c-4 .8-8 .8-12 0Z"/><path d="M12.6 17.2l1.8-1.8 1.8 1.8"/>
    </svg>
  );
}

export default ChuaHuongIcon;
