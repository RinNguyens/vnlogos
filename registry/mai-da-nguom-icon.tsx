// Mái đá Ngườm line icon (Thần Sa · Võ Nhai · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MaiDaNguomIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mái đá Ngườm". */
  title?: string;
};

/** Mái đá Ngườm, Thần Sa · Võ Nhai · Thái Nguyên. Line icon on the 24 px grid. */
export function MaiDaNguomIcon({ size = 24, color, strokeWidth = 1.75, title = "Mái đá Ngườm", ...props }: MaiDaNguomIconProps) {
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
      <path d="M2 3h20v3c-3 0-4.6 2-6 3.6-2 2.2-6 2.4-9.4 2.2-2 0-3.4 1-4.6 2.6Z"/><path d="M2 20.6h20"/><path d="M5.6 20.4l1.6-3 2.6 1.2-.6 1.8M13 20.4l1-3.4 2 1.4-.4 2"/>
    </svg>
  );
}

export default MaiDaNguomIcon;
