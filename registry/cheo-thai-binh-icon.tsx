// Chèo Thái Bình line icon (làng chèo Khuốc, Đông Hưng cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CheoThaiBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chèo Thái Bình". */
  title?: string;
};

/** Chèo Thái Bình, làng chèo Khuốc, Đông Hưng cũ · Hưng Yên. Line icon on the 24 px grid. */
export function CheoThaiBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Chèo Thái Bình", ...props }: CheoThaiBinhIconProps) {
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
      <path d="M3 12.6a9 9 0 0 1 18 0"/><path d="M12 12.6 6.4 6M12 12.6V3.6M12 12.6 17.6 6"/><path d="M7.6 12v3.4c0 1.4 8.8 1.4 8.8 0V12"/><path d="M7.6 12c0-1.2 8.8-1.2 8.8 0s-8.8 1.2-8.8 0Z"/><path d="M8.6 17.2l6.8 4.2M15.4 17.2l-6.8 4.2"/>
    </svg>
  );
}

export default CheoThaiBinhIcon;
