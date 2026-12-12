// Lễ hội Làm Chay Tầm Vu line icon (Tầm Vu (Châu Thành cũ) · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LamChayTamVuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lễ hội Làm Chay Tầm Vu". */
  title?: string;
};

/** Lễ hội Làm Chay Tầm Vu, Tầm Vu (Châu Thành cũ) · Tây Ninh. Line icon on the 24 px grid. */
export function LamChayTamVuIcon({ size = 24, color, strokeWidth = 1.75, title = "Lễ hội Làm Chay Tầm Vu", ...props }: LamChayTamVuIconProps) {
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
      <path d="M7 21.5L11 3.5M17 21.5L13 3.5"/><path d="M8 17.5h8M9 12.5h6M10 8h4"/><circle cx="10" cy="19.5" r=".8"/><circle cx="14" cy="19.5" r=".8"/><circle cx="12" cy="14.5" r=".8"/><path d="M12 3.5V2l2.5 0.8L12 3.5"/><path d="M3 21.5h18"/>
    </svg>
  );
}

export default LamChayTamVuIcon;
