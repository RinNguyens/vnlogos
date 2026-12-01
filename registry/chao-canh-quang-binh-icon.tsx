// Cháo canh Quảng Bình line icon (Đồng Hới · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChaoCanhQuangBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cháo canh Quảng Bình". */
  title?: string;
};

/** Cháo canh Quảng Bình, Đồng Hới · Quảng Trị. Line icon on the 24 px grid. */
export function ChaoCanhQuangBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Cháo canh Quảng Bình", ...props }: ChaoCanhQuangBinhIconProps) {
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
      <path d="M3 12h18"/><path d="M3 12c0 4.6 4 8 9 8s9-3.4 9-8"/><path d="M9.4 20h5.2"/><path d="M8 9c-1-1.4 1-2.4 0-4M12 9c-1-1.4 1-2.4 0-4M16 9c-1-1.4 1-2.4 0-4"/>
    </svg>
  );
}

export default ChaoCanhQuangBinhIcon;
