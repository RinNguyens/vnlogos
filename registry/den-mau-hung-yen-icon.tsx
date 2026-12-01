// Đền Mẫu Hưng Yên line icon (Phố Hiến · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DenMauHungYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đền Mẫu Hưng Yên". */
  title?: string;
};

/** Đền Mẫu Hưng Yên, Phố Hiến · Hưng Yên. Line icon on the 24 px grid. */
export function DenMauHungYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Đền Mẫu Hưng Yên", ...props }: DenMauHungYenIconProps) {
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
      <path d="M3.2 9.8C1.8 7.2 3.8 4.2 6.6 4.8c1-2.6 4.6-2.6 5.4 0 2.6-.4 4 2.6 2.2 5Z"/><path d="M6.8 9.8c.8 2 .4 4 1 5.8M10.4 9.8c-.6 2-.2 4-.8 5.8"/><path d="M11.6 13.4c1.4 0 2.4-.8 2.8-2.2h4.2c.4 1.4 1.4 2.2 2.8 2.2Z"/><path d="M13.4 13.4v2.2M19.6 13.4v2.2"/><path d="M2 15.6h20"/><path d="M6 18.2h12c-.6 2.6-11.4 2.6-12 0Z"/>
    </svg>
  );
}

export default DenMauHungYenIcon;
