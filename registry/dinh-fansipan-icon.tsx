// Đỉnh Fansipan line icon (dãy Hoàng Liên · Sa Pa · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhFansipanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đỉnh Fansipan". */
  title?: string;
};

/** Đỉnh Fansipan, dãy Hoàng Liên · Sa Pa · Lào Cai. Line icon on the 24 px grid. */
export function DinhFansipanIcon({ size = 24, color, strokeWidth = 1.75, title = "Đỉnh Fansipan", ...props }: DinhFansipanIconProps) {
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
      <path d="M2.5 18.5 L8.6 11 L10.2 12.2 L12 8.6 L14.2 11.8 L15.6 10.8 L21.5 18.5"/><path d="M12 3 L13.6 6.8 H10.4Z"/><path d="M2 21.6c1.5-1.4 3.5-1.4 5 0 1.5-1.4 3.5-1.4 5 0 1.5-1.4 3.5-1.4 5 0 1.5-1.4 3.5-1.4 5 0"/>
    </svg>
  );
}

export default DinhFansipanIcon;
