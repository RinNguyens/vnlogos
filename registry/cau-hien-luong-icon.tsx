// Cầu Hiền Lương line icon (Vĩnh Linh – Gio Linh cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauHienLuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu Hiền Lương". */
  title?: string;
};

/** Cầu Hiền Lương, Vĩnh Linh – Gio Linh cũ · Quảng Trị. Line icon on the 24 px grid. */
export function CauHienLuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu Hiền Lương", ...props }: CauHienLuongIconProps) {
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
      <path d="M2 13h20"/><path d="M2 9h20"/><path d="M5 9v4M9 9v4M15 9v4M19 9v4"/><path d="M12 8v6"/><path d="M7 13v4M17 13v4"/><path d="M2 19c2-1 3 1 5 0s3 1 5 0 3 1 5 0 3 1 5 0"/>
    </svg>
  );
}

export default CauHienLuongIcon;
