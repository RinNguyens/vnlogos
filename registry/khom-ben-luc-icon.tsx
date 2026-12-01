// Khóm Bến Lức line icon (Bến Lức · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhomBenLucIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Khóm Bến Lức". */
  title?: string;
};

/** Khóm Bến Lức, Bến Lức · Tây Ninh. Line icon on the 24 px grid. */
export function KhomBenLucIcon({ size = 24, color, strokeWidth = 1.75, title = "Khóm Bến Lức", ...props }: KhomBenLucIconProps) {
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
      <ellipse cx="12" cy="15" rx="5" ry="6.5"/><path d="M12 8.5V3M12 8.5 8.5 3.5M12 8.5l3.5-5M12 8.5 6.5 6M12 8.5l5.5-2.5"/><path d="M8 12l8 6M16 12l-8 6"/>
    </svg>
  );
}

export default KhomBenLucIcon;
