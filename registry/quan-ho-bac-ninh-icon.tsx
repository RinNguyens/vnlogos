// Quan họ Bắc Ninh line icon (Làng quan họ hai bờ sông Cầu · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type QuanHoBacNinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Quan họ Bắc Ninh". */
  title?: string;
};

/** Quan họ Bắc Ninh, Làng quan họ hai bờ sông Cầu · Bắc Ninh mới. Line icon on the 24 px grid. */
export function QuanHoBacNinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Quan họ Bắc Ninh", ...props }: QuanHoBacNinhIconProps) {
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
      <path d="M2.6 15.4h18.8l-2.6 3.6H5.2Z"/><path d="M6.8 10c0-3.4 2.4-5.8 5.2-5.8s5.2 2.4 5.2 5.8Z"/><path d="M12 10v5.4"/><path d="M2 21.6c1.6-1 3.4-1 5 0s3.4 1 5 0 3.4-1 5 0 3.4 1 5 0"/>
    </svg>
  );
}

export default QuanHoBacNinhIcon;
