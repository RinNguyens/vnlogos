// Chùa Một Cột line icon (Ba Đình · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaMotCotIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Một Cột". */
  title?: string;
};

/** Chùa Một Cột, Ba Đình · Hà Nội. Line icon on the 24 px grid. */
export function ChuaMotCotIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Một Cột", ...props }: ChuaMotCotIconProps) {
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
      <path d="M4.4 8.4c2 0 3.4-1.2 4-2.6h7.2c.6 1.4 2 2.6 4 2.6Z"/><path d="M7.4 8.4v4h9.2v-4"/><path d="M6 12.4h12"/><path d="M12 12.4V20"/><path d="M12 15.6l-3.6-3.2M12 15.6l3.6-3.2"/><path d="M3 20h18"/>
    </svg>
  );
}

export default ChuaMotCotIcon;
