// Reddit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjgiIGZpbGw9IiNmZjQ1MDAiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjEzLjE1IDEyOS4yMmExOC42IDE4LjYgMCAwIDAtMTguNjItMTguNjIgMTguNyAxOC43IDAgMCAwLTEyLjk3IDUuMmMtMTIuODEtOS4xNi0zMC4zNi0xNS4xMS00OS45LTE1Ljg4bDguNTUtMzkuOTggMjcuNzcgNS45NUExMy4yNyAxMy4yNyAwIDEgMCAxODEuMjYgNTJjLTUuMTkgMC05Ljc3IDMuMDYtMTEuOSA3LjQ4bC0zMC45OC02LjU2Yy0uOTItLjE1LTEuODMgMC0yLjQ0LjQ2YTMgMyAwIDAgMC0xLjM4IDIuMTNsLTkuNDYgNDQuNTZjLTE5Ljg0LjYyLTM3LjcgNi41Ny01MC42NiAxNS44OGExOC43IDE4LjcgMCAwIDAtMTIuOTctNS4yIDE4LjYgMTguNiAwIDAgMC03LjYzIDM1LjU2IDM0IDM0IDAgMCAwLS40NiA1LjY1YzAgMjguNjggMzMuNDIgNTIuMDMgNzQuNjIgNTIuMDNzNzQuNjItMjMuMiA3NC42Mi01Mi4wM2EzNSAzNSAwIDAgMC0uNDYtNS42NSAxOC44IDE4LjggMCAwIDAgMTAuOTktMTcuMDlNODUuMjcgMTQyLjVhMTMuMjggMTMuMjggMCAxIDEgMTMuMjggMTMuMjdjLTcuMzMuMTUtMTMuMjgtNS45NS0xMy4yOC0xMy4yOG03NC4zMiAzNS4yNmMtOS4xNiA5LjE1LTI2LjU1IDkuNzYtMzEuNTkgOS43Ni01LjE5IDAtMjIuNTgtLjc2LTMxLjU5LTkuNzZhMy40IDMuNCAwIDAgMSAwLTQuODkgMy40IDMuNCAwIDAgMSA0Ljg5IDBjNS44IDUuOCAxOCA3Ljc4IDI2LjcgNy43OHMyMS4wNi0xLjk4IDI2LjctNy43OGEzLjQgMy40IDAgMCAxIDQuODkgMCAzLjcgMy43IDAgMCAxIDAgNC44OW0tMi40NC0yMS44M2ExMy4yOCAxMy4yOCAwIDEgMSAxMy4yNy0xMy4yN2MwIDcuMTctNS45NSAxMy4yNy0xMy4yNyAxMy4yNyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDAgMC04LjQ4IDIwLjQ5bC0yLjMgMi4yOEEuNzIuNzIgMCAwIDAgMS43NSAyNEgxMmExMiAxMiAwIDAgMCAwLTI0bTQuMzkgMy4yYTIgMiAwIDEgMS0xLjk1IDIuNDZBMi40IDIuNCAwIDAgMCAxMi40MSA4YzEuNzcuMDggMy40LjU4IDQuNjggMS4zN0EyLjggMi44IDAgMSAxIDIwIDE0LjEyYy0uMDggMy4yNi0zLjYzIDUuODgtOCA1Ljg4LTQuMzUgMC03LjktMi42Mi04LTUuODdBMi44IDIuOCAwIDAgMSA1LjIgOC44Yy42NCAwIDEuMjQuMjIgMS43LjU5QTkuNiA5LjYgMCAwIDEgMTEuNTYgOGEzLjIzIDMuMjMgMCAwIDEgMi44OC0zLjIyIDIgMiAwIDAgMSAxLjk2LTEuNm0tOC4xIDguNGMtLjc4IDAtMS40Ni43OC0xLjUgMS44cy42NCAxLjQzIDEuNDIgMS40MyAxLjM3LS4zNyAxLjQyLTEuMzgtLjU1LTEuODUtMS4zNC0xLjg1bTcuNCAwYy0uNzggMC0xLjM4LjgzLTEuMzMgMS44NVMxNSAxNC44IDE1LjggMTQuOHMxLjQ3LS40MSAxLjQyLTEuNDNjLS4wNC0xLjAyLS43Mi0xLjgtMS41LTEuOE0xMiAxNS42cS0xLjQ4IDAtMi43Ny4xM2EuMjIuMjIgMCAwIDAtLjE5LjNBMy4yIDMuMiAwIDAgMCAxMi4wMSAxOGEzLjIgMy4yIDAgMCAwIDIuOTUtMS45Ni4yMi4yMiAwIDAgMC0uMTktLjMgMjggMjggMCAwIDAtMi43Ni0uMTQiLz48L3N2Zz4K\") center / contain no-repeat";

export type RedditLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Reddit, brand colour #FF4500. */
export function RedditLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Reddit", style, ...props }: RedditLogoProps) {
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
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default RedditLogo;
