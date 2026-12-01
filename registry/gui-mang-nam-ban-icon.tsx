// Gùi và choàng Mảng line icon (Nặm Ban · Sìn Hồ cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GuiMangNamBanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gùi và choàng Mảng". */
  title?: string;
};

/** Gùi và choàng Mảng, Nặm Ban · Sìn Hồ cũ · Lai Châu. Line icon on the 24 px grid. */
export function GuiMangNamBanIcon({ size = 24, color, strokeWidth = 1.75, title = "Gùi và choàng Mảng", ...props }: GuiMangNamBanIconProps) {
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
      <path d="M3.4 7h10.4l-1.8 13.4H5.2Z"/><path d="M6 7c-.6-3 3.6-4 4.2-.4"/><path d="M4.2 12h9M4.8 16.2h8"/><path d="M15.6 9.4c1.6-.6 3.8-.6 5.2 0l-.6 11h-4Z"/><path d="M18.2 9.2v11.2"/>
    </svg>
  );
}

export default GuiMangNamBanIcon;
