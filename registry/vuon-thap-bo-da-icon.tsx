// Vườn tháp Bổ Đà line icon (Chùa Bổ Đà, Việt Yên · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VuonThapBoDaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Vườn tháp Bổ Đà". */
  title?: string;
};

/** Vườn tháp Bổ Đà, Chùa Bổ Đà, Việt Yên · Bắc Ninh mới. Line icon on the 24 px grid. */
export function VuonThapBoDaIcon({ size = 24, color, strokeWidth = 1.75, title = "Vườn tháp Bổ Đà", ...props }: VuonThapBoDaIconProps) {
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
      <path d="M2 21h20M2 16.4h20v4.6"/><path d="M2 16.4l1-1.4h18l1 1.4"/><path d="M5.6 15V11h3v4M6 11l1.1-3 1.1 3"/><path d="M10.4 15V8.4h3.2V15M10.6 8.4 12 4l1.4 4.4"/><path d="M15.6 15v-3.4h2.8V15M16 11.6l1-2.6 1 2.6"/>
    </svg>
  );
}

export default VuonThapBoDaIcon;
