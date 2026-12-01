// Đèo Pha Đin line icon (Bình Thuận · Thuận Châu cũ · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DeoPhaDinThuanChauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đèo Pha Đin". */
  title?: string;
};

/** Đèo Pha Đin, Bình Thuận · Thuận Châu cũ · Sơn La. Line icon on the 24 px grid. */
export function DeoPhaDinThuanChauIcon({ size = 24, color, strokeWidth = 1.75, title = "Đèo Pha Đin", ...props }: DeoPhaDinThuanChauIconProps) {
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
      <path d="M2 11 6 6.4l3.4 4L12 10l2.6.4L18 5.6l4 5"/><path d="M10.4 10.4V5.4c0-.8 3.2-.8 3.2 0v5"/><path d="M8 21.6c3-.6 6.6-.6 7-1.8.4-1.2-4.8-1-4.6-2.4.2-1.2 4.4-1 4.6-2.2"/>
    </svg>
  );
}

export default DeoPhaDinThuanChauIcon;
