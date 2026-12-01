// Tam Đảo line icon (Tam Đảo · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TamDaoBaDinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tam Đảo". */
  title?: string;
};

/** Tam Đảo, Tam Đảo · Phú Thọ mới. Line icon on the 24 px grid. */
export function TamDaoBaDinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Tam Đảo", ...props }: TamDaoBaDinhIconProps) {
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
      <path d="M2 14 6 7.6l2.6 3.4L12 4l3.4 7 2.6-3.4L22 14"/><path d="M2 17.4c1.4-1.2 2.8-1.2 4 0s2.8 1.2 4 0 2.8-1.2 4 0 2.8 1.2 4 0 2.8-1.2 4 0"/><path d="M4 21h16"/>
    </svg>
  );
}

export default TamDaoBaDinhIcon;
