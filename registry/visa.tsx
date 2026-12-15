// Visa logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxYTFmNzEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTkuMTEgOC4yNi0zLjE0IDcuNUgzLjkyTDIuMzcgOS43OGMtLjA5LS4zNy0uMTctLjUtLjQ2LS42NkE4IDggMCAwIDAgMCA4LjQ4bC4wNS0uMjJoMy4zYS45LjkgMCAwIDEgLjg5Ljc3bC44MiA0LjMzIDIuMDEtNS4xem04LjA0IDUuMDVjMC0xLjk4LTIuNzQtMi4wOS0yLjcyLTIuOTcgMC0uMjcuMjYtLjU2LjgyLS42M2EzLjcgMy43IDAgMCAxIDEuOTEuMzRsLjM0LTEuNmE1IDUgMCAwIDAtMS44MS0uMzNjLTEuOTIgMC0zLjI3IDEuMDItMy4yOCAyLjQ4LS4wMSAxLjA4Ljk2IDEuNjggMS43IDIuMDQuNzUuMzcgMSAuNiAxIC45MyAwIC41LS42LjczLTEuMTYuNzQtLjk3LjAxLTEuNTQtLjI2LTEuOTktLjQ3bC0uMzUgMS42NGMuNDUuMiAxLjMuMzkgMi4xNi40IDIuMDMgMCAzLjM3LTEuMDEgMy4zNy0yLjU3bTUuMDcgMi40NUgyNGwtMS41Ni03LjVoLTEuNjZhLjkuOSAwIDAgMC0uODMuNTVsLTIuOSA2Ljk1aDIuMDNsLjQtMS4xMmgyLjV6bS0yLjE3LTIuNjYgMS4wMi0yLjgxLjYgMi44MXptLTguMTYtNC44NC0xLjYgNy41SDguMzRsMS42LTcuNXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0ZTU2ZDYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTkuMTEgOC4yNi0zLjE0IDcuNUgzLjkyTDIuMzcgOS43OGMtLjA5LS4zNy0uMTctLjUtLjQ2LS42NkE4IDggMCAwIDAgMCA4LjQ4bC4wNS0uMjJoMy4zYS45LjkgMCAwIDEgLjg5Ljc3bC44MiA0LjMzIDIuMDEtNS4xem04LjA0IDUuMDVjMC0xLjk4LTIuNzQtMi4wOS0yLjcyLTIuOTcgMC0uMjcuMjYtLjU2LjgyLS42M2EzLjcgMy43IDAgMCAxIDEuOTEuMzRsLjM0LTEuNmE1IDUgMCAwIDAtMS44MS0uMzNjLTEuOTIgMC0zLjI3IDEuMDItMy4yOCAyLjQ4LS4wMSAxLjA4Ljk2IDEuNjggMS43IDIuMDQuNzUuMzcgMSAuNiAxIC45MyAwIC41LS42LjczLTEuMTYuNzQtLjk3LjAxLTEuNTQtLjI2LTEuOTktLjQ3bC0uMzUgMS42NGMuNDUuMiAxLjMuMzkgMi4xNi40IDIuMDMgMCAzLjM3LTEuMDEgMy4zNy0yLjU3bTUuMDcgMi40NUgyNGwtMS41Ni03LjVoLTEuNjZhLjkuOSAwIDAgMC0uODMuNTVsLTIuOSA2Ljk1aDIuMDNsLjQtMS4xMmgyLjV6bS0yLjE3LTIuNjYgMS4wMi0yLjgxLjYgMi44MXptLTguMTYtNC44NC0xLjYgNy41SDguMzRsMS42LTcuNXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtOS4xMSA4LjI2LTMuMTQgNy41SDMuOTJMMi4zNyA5Ljc4Yy0uMDktLjM3LS4xNy0uNS0uNDYtLjY2QTggOCAwIDAgMCAwIDguNDhsLjA1LS4yMmgzLjNhLjkuOSAwIDAgMSAuODkuNzdsLjgyIDQuMzMgMi4wMS01LjF6bTguMDQgNS4wNWMwLTEuOTgtMi43NC0yLjA5LTIuNzItMi45NyAwLS4yNy4yNi0uNTYuODItLjYzYTMuNyAzLjcgMCAwIDEgMS45MS4zNGwuMzQtMS42YTUgNSAwIDAgMC0xLjgxLS4zM2MtMS45MiAwLTMuMjcgMS4wMi0zLjI4IDIuNDgtLjAxIDEuMDguOTYgMS42OCAxLjcgMi4wNC43NS4zNyAxIC42IDEgLjkzIDAgLjUtLjYuNzMtMS4xNi43NC0uOTcuMDEtMS41NC0uMjYtMS45OS0uNDdsLS4zNSAxLjY0Yy40NS4yIDEuMy4zOSAyLjE2LjQgMi4wMyAwIDMuMzctMS4wMSAzLjM3LTIuNTdtNS4wNyAyLjQ1SDI0bC0xLjU2LTcuNWgtMS42NmEuOS45IDAgMCAwLS44My41NWwtMi45IDYuOTVoMi4wM2wuNC0xLjEyaDIuNXptLTIuMTctMi42NiAxLjAyLTIuODEuNiAyLjgxem0tOC4xNi00Ljg0LTEuNiA3LjVIOC4zNGwxLjYtNy41eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type VisaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Visa, brand colour #1A1F71. */
export function VisaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Visa", style, ...props }: VisaLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default VisaLogo;
