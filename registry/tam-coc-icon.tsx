// Tam Cốc line icon (Hoa Lư · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TamCocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tam Cốc". */
  title?: string;
};

/** Tam Cốc, Hoa Lư · Ninh Bình mới. Line icon on the 24 px grid. */
export function TamCocIcon({ size = 24, color, strokeWidth = 1.75, title = "Tam Cốc", ...props }: TamCocIconProps) {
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
      <path d="M2.5 10c.6-3.2 1.8-5 3.2-5s2.6 1.8 3.2 5"/><path d="M12.5 10c.8-3.8 2.3-6 4.2-6s3.4 2.2 4.3 6"/><path d="M2 10h20"/><path d="M3 16.5c6 1.6 12 1.6 18 0l-1.6 2.6c-5.2 1.2-9.6 1.2-14.8 0Z"/><path d="M12 14l3-2.4 3 2.4Z"/><path d="M15 14v2"/><path d="M18.4 16.8l2 4.2"/>
    </svg>
  );
}

export default TamCocIcon;
