// Tháp Mường Và line icon (Mường Và · Sốp Cộp · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapMuongVaSopCopIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp Mường Và". */
  title?: string;
};

/** Tháp Mường Và, Mường Và · Sốp Cộp · Sơn La. Line icon on the 24 px grid. */
export function ThapMuongVaSopCopIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp Mường Và", ...props }: ThapMuongVaSopCopIconProps) {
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
      <path d="M6 20.6h12M7.4 20.6l.4-3h8.4l.4 3M8.6 17.6l.4-3h6l.4 3M9.8 14.6l.4-2.6h3.6l.4 2.6"/><path d="M10.6 12c0-2.6.6-4.6 1.4-7.6.8 3 1.4 5 1.4 7.6"/><path d="M12 4.4V2.4"/><path d="M2 20.6h20"/>
    </svg>
  );
}

export default ThapMuongVaSopCopIcon;
