// Trang phục Dao Tiền line icon (Vân Hồ, Mộc Châu, Phù Yên cũ · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrangPhucDaoTienSonLaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trang phục Dao Tiền". */
  title?: string;
};

/** Trang phục Dao Tiền, Vân Hồ, Mộc Châu, Phù Yên cũ · Sơn La. Line icon on the 24 px grid. */
export function TrangPhucDaoTienSonLaIcon({ size = 24, color, strokeWidth = 1.75, title = "Trang phục Dao Tiền", ...props }: TrangPhucDaoTienSonLaIconProps) {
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
      <path d="M2 3h20"/><path d="M8.4 4.6 4.4 6.4 3.8 9l2.6.4 1-1.2V11h9.2V8.2l1 1.2 2.6-.4-.6-2.6-4-1.8"/><path d="M7.6 11 6 21h12l-1.6-10"/><path d="M6.8 15h10.4M6.4 18h11.2"/><circle cx="10" cy="9.4" r=".6"/><circle cx="14" cy="9.4" r=".6"/>
    </svg>
  );
}

export default TrangPhucDaoTienSonLaIcon;
