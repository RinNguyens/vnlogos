// Rô băm Trà Vinh line icon (Ba Se · Châu Thành · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RoBamTraVinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rô băm Trà Vinh". */
  title?: string;
};

/** Rô băm Trà Vinh, Ba Se · Châu Thành · Vĩnh Long. Line icon on the 24 px grid. */
export function RoBamTraVinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Rô băm Trà Vinh", ...props }: RoBamTraVinhIconProps) {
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
      <path d="M12 2.4 10.2 9h3.6Z"/><path d="M9.4 9h5.2l.8 3.4H8.6Z"/><path d="M8.6 12.4h6.8l.8 3.4H7.8Z"/><path d="M7.4 15.8h9.2c0 1.6-9.2 1.6-9.2 0Z"/><path d="M10.4 17v4h3.2v-4"/><path d="M8 21.4h8"/>
    </svg>
  );
}

export default RoBamTraVinhIcon;
