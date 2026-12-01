// Mật ong Vân Thuỷ line icon (Vân Thuỷ · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MatOngVanThuyIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mật ong Vân Thuỷ". */
  title?: string;
};

/** Mật ong Vân Thuỷ, Vân Thuỷ · Lạng Sơn. Line icon on the 24 px grid. */
export function MatOngVanThuyIcon({ size = 24, color, strokeWidth = 1.75, title = "Mật ong Vân Thuỷ", ...props }: MatOngVanThuyIconProps) {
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
      <path d="M5.6 9h9.6v1.4c1.6 1 2 3 1.8 5.4-.2 2.8-1.8 4.2-6.6 4.2s-6.4-1.4-6.6-4.2c-.2-2.4.2-4.4 1.8-5.4Z"/><path d="M5 7.2h10.8V9H5Z"/><path d="M13 7 18.4 2"/><ellipse cx="19.4" cy="10" rx="2" ry="1.4"/><path d="M18.8 8.8c-.6-1.4.4-1.8.8-.6M20 8.8c.4-1.4 1.4-1 .8.4"/>
    </svg>
  );
}

export default MatOngVanThuyIcon;
