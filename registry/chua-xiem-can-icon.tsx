// Chùa Xiêm Cán line icon (Vĩnh Trạch Đông · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaXiemCanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Xiêm Cán". */
  title?: string;
};

/** Chùa Xiêm Cán, Vĩnh Trạch Đông · Cà Mau. Line icon on the 24 px grid. */
export function ChuaXiemCanIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Xiêm Cán", ...props }: ChuaXiemCanIconProps) {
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
      <path d="M12 2v2"/><path d="M9.4 10 12 4l2.6 6"/><path d="M4 10l1.6-4 1.6 4M16.8 10l1.6-4 1.6 4"/><path d="M3 10h18v10H3Z"/><path d="M9.6 20v-3.6a2.4 2.4 0 0 1 4.8 0V20"/><path d="M2 21h20"/>
    </svg>
  );
}

export default ChuaXiemCanIcon;
