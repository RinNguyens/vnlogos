// Adobe Lightroom Classic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MiI+PHRpdGxlPkFkb2JlIExpZ2h0cm9vbSBDbGFzc2ljPC90aXRsZT48cGF0aCBmaWxsPSIjMDAxZTM2IiBkPSJNMzQuNDcgMEg3LjUzQTcuNTMgNy41MyAwIDAgMCAwIDcuNTN2MjYuOTRBNy41MyA3LjUzIDAgMCAwIDcuNTMgNDJoMjYuOTRBNy41MyA3LjUzIDAgMCAwIDQyIDM0LjQ3VjcuNTNBNy41MyA3LjUzIDAgMCAwIDM0LjQ3IDAiLz48cGF0aCBmaWxsPSIjMzFhOGZmIiBkPSJNMy4wNCAxMS4xNWg1LjEydjE0LjdoNy41NHY0LjY2SDMuMDR6bTIwLjYgNC4wMnEuODcgMCAxLjQ1LjA4djQuMDhxLS4zMy0uMDQtLjc1LS4wMy0xLjkxLjA2LTIuNzUuMjlWMzAuNWgtNC42OFYxNi4yNmMxLjk0LS44IDQuNzEtMS4xIDYuNzMtMS4xbTE1Ljc2LTMuNjQtLjA0IDQuODNhNiA2IDAgMCAwLTMuNTItLjljLTIuNzggMC00LjY4IDEuNjgtNC42OCA1LjE1IDAgMy44NCAxLjgyIDUuNjYgNC42NSA1LjY2IDEuMTMgMCAyLjUxLS4yIDMuNjQtLjk1bC4wNiA0LjdjLS43NS41LTIuMDUuODItNC4zNi44Mi02LjYuMDUtOS40NS00LjY2LTkuNDUtMTAuMTUgMC01LjQzIDMuNDYtOS45IDkuNTktOS45NHEyLjgzLS4wMiA0LjEuNzgiLz48L3N2Zz4K";

export type AdobeLightroomClassicLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Lightroom Classic, brand colour #31A8FF. */
export function AdobeLightroomClassicLogo({ size = 48, alt = "Adobe Lightroom Classic", style, ...props }: AdobeLightroomClassicLogoProps) {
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

export default AdobeLightroomClassicLogo;
