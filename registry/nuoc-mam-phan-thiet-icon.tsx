// Nước mắm Phan Thiết line icon (Phan Thiết · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NuocMamPhanThietIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nước mắm Phan Thiết". */
  title?: string;
};

/** Nước mắm Phan Thiết, Phan Thiết · Lâm Đồng. Line icon on the 24 px grid. */
export function NuocMamPhanThietIcon({ size = 24, color, strokeWidth = 1.75, title = "Nước mắm Phan Thiết", ...props }: NuocMamPhanThietIconProps) {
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
      <path d="M3 4h12l-.6 14H3.6Z"/><path d="M3.2 7h11.6M3.4 15h11.2"/><path d="M14.4 16h3v1.4"/><path d="M17.4 18.6c-.4.8-.4 1.4 0 1.8.4-.4.4-1 0-1.8Z"/><path d="M2 22h20"/>
    </svg>
  );
}

export default NuocMamPhanThietIcon;
