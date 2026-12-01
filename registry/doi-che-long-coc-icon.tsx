// Đồi chè Long Cốc line icon (Long Cốc, Tân Sơn · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DoiCheLongCocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đồi chè Long Cốc". */
  title?: string;
};

/** Đồi chè Long Cốc, Long Cốc, Tân Sơn · Phú Thọ mới. Line icon on the 24 px grid. */
export function DoiCheLongCocIcon({ size = 24, color, strokeWidth = 1.75, title = "Đồi chè Long Cốc", ...props }: DoiCheLongCocIconProps) {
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
      <path d="M9 20c1.4-5 4-8 7.4-8S22 15 22.6 20"/><path d="M12.4 20c.8-2.2 2.2-3.6 4-3.6s3.2 1.4 4 3.6"/><path d="M6 8.6V20"/><path d="M6 8.6 2.2 6.8M6 8.6 2.6 11.4M6 8.6l3.8-1.8M6 8.6l3.4 2.8M6 8.6V4"/><path d="M2 20h20.6"/>
    </svg>
  );
}

export default DoiCheLongCocIcon;
