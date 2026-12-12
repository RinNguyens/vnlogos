// Hát trống quân line icon (Dạ Trạch, Khoái Châu cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrongQuanHungYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hát trống quân". */
  title?: string;
};

/** Hát trống quân, Dạ Trạch, Khoái Châu cũ · Hưng Yên. Line icon on the 24 px grid. */
export function TrongQuanHungYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Hát trống quân", ...props }: TrongQuanHungYenIconProps) {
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
      <path d="M2.6 10h5.2M3.6 10l-0.6 4M6.8 10l0.6 4M16.2 10h5.2M17.2 10l-0.6 4M20.4 10l0.6 4"/><path d="M5.2 10L12 11.8l6.8-1.8"/><path d="M12 11.8v2.6M9.4 14.6h5.2"/><path d="M12.6 20l5.6-2.8M14.6 22l5.6-2.8"/><path d="M18.2 2a2.8 2.8 0 1 0 3 3.6 2.2 2.2 0 0 1-3-3.6Z"/>
    </svg>
  );
}

export default TrongQuanHungYenIcon;
