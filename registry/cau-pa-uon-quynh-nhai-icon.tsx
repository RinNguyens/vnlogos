// Cầu Pá Uôn line icon (Quỳnh Nhai · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauPaUonQuynhNhaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu Pá Uôn". */
  title?: string;
};

/** Cầu Pá Uôn, Quỳnh Nhai · Sơn La. Line icon on the 24 px grid. */
export function CauPaUonQuynhNhaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu Pá Uôn", ...props }: CauPaUonQuynhNhaiIconProps) {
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
      <path d="M2 5.6h20"/><path d="M6 5.6l-.4 13M12 5.6v13M18 5.6l.4 13"/><path d="M2 18.6h20"/><path d="M4 21.2c2.6-1 5.4-1 8 0s5.4 1 8 0"/>
    </svg>
  );
}

export default CauPaUonQuynhNhaiIcon;
