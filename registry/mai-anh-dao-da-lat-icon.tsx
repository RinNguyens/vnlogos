// Mai anh đào Đà Lạt line icon (Đà Lạt · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MaiAnhDaoDaLatIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mai anh đào Đà Lạt". */
  title?: string;
};

/** Mai anh đào Đà Lạt, Đà Lạt · Lâm Đồng. Line icon on the 24 px grid. */
export function MaiAnhDaoDaLatIcon({ size = 24, color, strokeWidth = 1.75, title = "Mai anh đào Đà Lạt", ...props }: MaiAnhDaoDaLatIconProps) {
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
      <path d="M2 21c4-3 8-6 11-10 2-3 4-5 9-7"/><path d="M9 15c0-2-.6-3.6-1.6-4.6"/><circle cx="6" cy="8" r="2.2"/><circle cx="13" cy="12" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="5" cy="17" r="1.6"/>
    </svg>
  );
}

export default MaiAnhDaoDaLatIcon;
