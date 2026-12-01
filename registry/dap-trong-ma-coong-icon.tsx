// Lễ hội Đập trống Ma Coong line icon (Bố Trạch cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DapTrongMaCoongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lễ hội Đập trống Ma Coong". */
  title?: string;
};

/** Lễ hội Đập trống Ma Coong, Bố Trạch cũ · Quảng Trị. Line icon on the 24 px grid. */
export function DapTrongMaCoongIcon({ size = 24, color, strokeWidth = 1.75, title = "Lễ hội Đập trống Ma Coong", ...props }: DapTrongMaCoongIconProps) {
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
      <path d="M3 4h18"/><path d="M5 4v17M19 4v17"/><path d="M12 4v2"/><path d="M7 11a5 4 0 1 0 10 0a5 4 0 0 0-10 0Z"/><path d="M14.4 8.4l-1.4 1.6 1 1-1.2 1.6"/>
    </svg>
  );
}

export default DapTrongMaCoongIcon;
