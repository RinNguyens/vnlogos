// Chùa Ông Cù lao Phố line icon (Cù lao Phố, Biên Hoà cũ · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaOngCuLaoPhoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Ông Cù lao Phố". */
  title?: string;
};

/** Chùa Ông Cù lao Phố, Cù lao Phố, Biên Hoà cũ · Đồng Nai. Line icon on the 24 px grid. */
export function ChuaOngCuLaoPhoIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Ông Cù lao Phố", ...props }: ChuaOngCuLaoPhoIconProps) {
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
      <path d="M3 12c2 0 3-1 4-3h10c1 2 2 3 4 3"/><path d="M5 12v7h14v-7"/><path d="M7 9V7.5M10 9V7.5M14 9V7.5M17 9V7.5"/><path d="M10 19v-4h4v4"/><circle cx="6.5" cy="14.5" r="1"/><circle cx="17.5" cy="14.5" r="1"/><path d="M2.5 21.5h19"/>
    </svg>
  );
}

export default ChuaOngCuLaoPhoIcon;
