// Võ cổ truyền Bình Định line icon (An Nhơn · Tây Sơn · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VoCoTruyenBinhDinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Võ cổ truyền Bình Định". */
  title?: string;
};

/** Võ cổ truyền Bình Định, An Nhơn · Tây Sơn · Gia Lai. Line icon on the 24 px grid. */
export function VoCoTruyenBinhDinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Võ cổ truyền Bình Định", ...props }: VoCoTruyenBinhDinhIconProps) {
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
      <path d="M5.6 21L15.4 2M18.4 21L8.6 2"/><path d="M12 7.6L9 5.8c-.6 1-.6 2.4 0 3.6ZM12 7.6l3-1.8c.6 1 .6 2.4 0 3.6Z"/><path d="M11.4 8.6l-.8 5.4M12.6 8.6l1 5.2"/><path d="M3 21h18"/>
    </svg>
  );
}

export default VoCoTruyenBinhDinhIcon;
