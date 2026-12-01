// Tràng An line icon (Hoa Lư · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrangAnIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tràng An". */
  title?: string;
};

/** Tràng An, Hoa Lư · Ninh Bình mới. Line icon on the 24 px grid. */
export function TrangAnIcon({ size = 24, color, strokeWidth = 1.75, title = "Tràng An", ...props }: TrangAnIconProps) {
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
      <path d="M2.6 17c.4-3.8 1.5-6.2 3.1-6.2 1 0 1.8.9 2.3 2.2"/><path d="M7.6 17c.2-5 1.2-9.6 3-11.6 1.6-1.6 4.4-1.6 6 0 1.8 2 2.8 6.6 3 11.6"/><path d="M11.5 17v-1.2a2.1 2.1 0 0 1 4.2 0V17"/><path d="M2 17h20"/><path d="M7 20.2c3.4.9 6.6.9 10 0"/>
    </svg>
  );
}

export default TrangAnIcon;
