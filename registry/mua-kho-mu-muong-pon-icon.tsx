// Múa Khơ Mú line icon (Mường Pồn · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MuaKhoMuMuongPonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Múa Khơ Mú". */
  title?: string;
};

/** Múa Khơ Mú, Mường Pồn · Điện Biên. Line icon on the 24 px grid. */
export function MuaKhoMuMuongPonIcon({ size = 24, color, strokeWidth = 1.75, title = "Múa Khơ Mú", ...props }: MuaKhoMuMuongPonIconProps) {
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
      <path d="M6.4 21 4 6M9.6 21l2.6-15"/><path d="M4 6 3.2 2.8M4 6l1.2-3.2M12.2 6l-.4-3.2M12.2 6l1.4-3"/><circle cx="17.4" cy="14.6" r="4"/><circle cx="17.4" cy="14.6" r="1.2"/><path d="M17.4 10.6V8.6"/>
    </svg>
  );
}

export default MuaKhoMuMuongPonIcon;
