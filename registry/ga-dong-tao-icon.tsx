// Gà Đông Tảo line icon (Đông Tảo, Khoái Châu cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GaDongTaoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gà Đông Tảo". */
  title?: string;
};

/** Gà Đông Tảo, Đông Tảo, Khoái Châu cũ · Hưng Yên. Line icon on the 24 px grid. */
export function GaDongTaoIcon({ size = 24, color, strokeWidth = 1.75, title = "Gà Đông Tảo", ...props }: GaDongTaoIconProps) {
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
      <path d="M6.4 9.6c-.6 3.6 1.4 5.8 5.4 5.8 3.6 0 5.6-2 5.6-4.6 0-1.4-.6-2.4-1.6-3"/><path d="M6.4 9.6C4.4 8.2 3.6 5.8 4.2 3.4c1.2 1.6 2.6 2.4 3.8 2.6M8 6c-.4-1.8.2-3.4 1.6-4.2.4 2 1.2 3.4 2.6 4.4"/><path d="M12.2 6.2c1.4.8 2.6 1.4 3.8 1.6.4-1.4 1.2-2.6 1.2-3.6 0-1.4-1-2.2-2.2-2.2-1.4 0-2.4 1.2-2.4 2.6"/><path d="M14.6 1.8c.2-.8 1-1 1.4-.4.4-.6 1.2-.4 1.4.4"/><path d="M17.2 3.6l1.8.6-1.8.6"/><path d="M8.6 15.4h2.4v4.8H8.6ZM12.4 15.4h2.4v4.8h-2.4Z"/><path d="M7.4 21h4.2M11.6 21h4.4"/>
    </svg>
  );
}

export default GaDongTaoIcon;
