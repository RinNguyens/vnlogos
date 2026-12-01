// Then Kin Pang line icon (Khổng Lào · Phong Thổ cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThenKinPangKhongLaoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Then Kin Pang". */
  title?: string;
};

/** Then Kin Pang, Khổng Lào · Phong Thổ cũ · Lai Châu. Line icon on the 24 px grid. */
export function ThenKinPangKhongLaoIcon({ size = 24, color, strokeWidth = 1.75, title = "Then Kin Pang", ...props }: ThenKinPangKhongLaoIconProps) {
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
      <circle cx="7.6" cy="16.4" r="4.4"/><path d="M10.8 13.2 19.6 4.4"/><path d="M18.6 3.4l2 2"/><path d="M15 12.6c-.8-.8-2-1-3.2-.6.8.4 1.4.8 1.8 1.4l-.6 1.6 1.4-.8 1.4.8-.6-1.6c.4-.6 1-1 1.8-1.4-1.2-.4-2.4-.2-3.2.6"/><path d="M2 3h9"/>
    </svg>
  );
}

export default ThenKinPangKhongLaoIcon;
