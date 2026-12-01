// Vườn cò Bằng Lăng line icon (Thốt Nốt · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VuonCoBangLangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Vườn cò Bằng Lăng". */
  title?: string;
};

/** Vườn cò Bằng Lăng, Thốt Nốt · Cần Thơ. Line icon on the 24 px grid. */
export function VuonCoBangLangIcon({ size = 24, color, strokeWidth = 1.75, title = "Vườn cò Bằng Lăng", ...props }: VuonCoBangLangIconProps) {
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
      <path d="M4 14c-1.6-2.6.4-5.4 3-5 .6-2.4 3.6-3.4 5-2 1.6-1.4 4.6-.4 5 2 2.6-.4 4.6 2.4 3 5-2 1.6-14 1.6-16 0Z"/><path d="M12 15v5"/><path d="M2 21h20"/><path d="M13 3.6c-1-1-2.4-1-3 0M13 3.6c1-1 2.4-1 3 0"/><path d="M8 11.4h.01M12 10h.01M16 11.4h.01"/>
    </svg>
  );
}

export default VuonCoBangLangIcon;
