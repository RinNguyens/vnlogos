// Động Ngườm Ngao line icon (Bản Gun, Đàm Thuỷ · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DongNguomNgaoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Động Ngườm Ngao". */
  title?: string;
};

/** Động Ngườm Ngao, Bản Gun, Đàm Thuỷ · Cao Bằng. Line icon on the 24 px grid. */
export function DongNguomNgaoIcon({ size = 24, color, strokeWidth = 1.75, title = "Động Ngườm Ngao", ...props }: DongNguomNgaoIconProps) {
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
      <path d="M2 21h20"/><path d="M3.4 21V11.4c0-2.6 1-4.4 2.6-5.6 1.4-1 2.2-.2 3.2-1.4C10.6 3 13 2.8 14.6 4c1.2.8 2.4.4 3.4 1.6 1.6 1.8 2.6 3.6 2.6 6.4V21"/><path d="M7.4 6.2l.6 5 .8-5.4"/><path d="M15 5l.6 2.6.6-2.4"/><path d="M6.8 21l.8-5.4h1.4l.8 5.4"/><path d="M12.6 18.6c1.4-.6 3-.6 4.4 0M13.6 21c1.2-.6 2.8-.6 4 0"/>
    </svg>
  );
}

export default DongNguomNgaoIcon;
