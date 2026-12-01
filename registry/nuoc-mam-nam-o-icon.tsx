// Nước mắm Nam Ô line icon (Liên Chiểu cũ · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NuocMamNamOIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nước mắm Nam Ô". */
  title?: string;
};

/** Nước mắm Nam Ô, Liên Chiểu cũ · Đà Nẵng. Line icon on the 24 px grid. */
export function NuocMamNamOIcon({ size = 24, color, strokeWidth = 1.75, title = "Nước mắm Nam Ô", ...props }: NuocMamNamOIconProps) {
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
      <path d="M12 4s5 6 5 9.4a5 5 0 0 1-10 0C7 10 12 4 12 4Z"/><path d="M3 19c1.6-1 3-1 4.6 0s3 1 4.6 0 3-1 4.6 0 3 1 4.6 0"/>
    </svg>
  );
}

export default NuocMamNamOIcon;
