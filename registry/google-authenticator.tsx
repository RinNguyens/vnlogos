// Google Authenticator logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIGJhc2VQcm9maWxlPSJiYXNpYyIgdmlld0JveD0iNjQuMyA4NSAzODMuNCAzNDEuOSI+PHRpdGxlPkdvb2dsZSBBdXRoZW50aWNhdG9yPC90aXRsZT48cGF0aCBmaWxsPSIjMWE3M2U4IiBkPSJNNDQwIDI1NmEzMSAzMSAwIDAgMS0zMSAzMUgzMDJsLTQ2LTkzIDQ5LjctODZhMzEgMzEgMCAwIDEgNTMuNyAzMWwtNDkuNyA4Nkg0MDlhMzEgMzEgMCAwIDEgMzEgMzEiLz48cGF0aCBmaWxsPSIjZWE0MzM1IiBkPSJNMzQ4IDQxNS4zYTMxIDMxIDAgMCAxLTQyLjMtMTEuM0wyNTYgMzE4bC00OS43IDg2YTMxIDMxIDAgMCAxLTUzLjctMzFsNDkuNy04NiA1My43LTIgNTMuNyAyIDQ5LjcgODZhMzEgMzEgMCAwIDEtMTEuNCA0Mi4zIi8+PHBhdGggZmlsbD0iI2ZiYmMwNCIgZD0ibTI1NiAxOTQtMTQgMzgtMzkuNy03LTQ5LjctODZhMzEgMzEgMCAwIDEgNTMuNy0zMXoiLz48cGF0aCBmaWxsPSIjMzRhODUzIiBkPSJtMjQ4IDIyNS0zNiA2MkgxMDNhMzEgMzEgMCAwIDEgMC02MnoiLz48cGF0aCBmaWxsPSIjMTg1ZGI3IiBkPSJNMzA5LjcgMjg3SDIwMi4zbDUzLjctOTN6Ii8+PC9zdmc+Cg==";

export type GoogleAuthenticatorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Authenticator, brand colour #1A73E8. */
export function GoogleAuthenticatorLogo({ size = 48, alt = "Google Authenticator", style, ...props }: GoogleAuthenticatorLogoProps) {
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

export default GoogleAuthenticatorLogo;
