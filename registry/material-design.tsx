// Material Design logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0xLjQyIC0xLjQyIDcyLjg0IDcyLjg0Ij48dGl0bGU+TWF0ZXJpYWwgRGVzaWduPC90aXRsZT48cmVjdCB3aWR0aD0iNzAiIGhlaWdodD0iNzAiIGZpbGw9IiMwMDYzOWIiIHJ4PSIyMSIvPjxwYXRoIGZpbGw9IiNmYmY3ZmYiIGQ9Ik0zNSA1OWEyNCAyNCAwIDAgMS05LjM4LTEuODUgMjUgMjUgMCAwIDEtNy42NC01LjEzIDI1IDI1IDAgMCAxLTUuMTItNy42NEEyNCAyNCAwIDAgMSAxMSAzNXEwLTUuMDEgMS44NS05LjM4YTI0IDI0IDAgMCAxIDEyLjc2LTEyLjdBMjMgMjMgMCAwIDEgMzUgMTAuOTlxNS4wMiAwIDkuMzggMS45MWEyMyAyMyAwIDAgMSA3LjU4IDUuMTMgMjMgMjMgMCAwIDEgNS4xMyA3LjU4QTIzIDIzIDAgMCAxIDU5IDM1cTAgNC45Ny0xLjkgOS4zOEEyMy45IDIzLjkgMCAwIDEgMzUgNTlNMTkuNzMgNDcuMjdWMjIuNzNhMTkgMTkgMCAwIDAtMy4yMiA1LjY3cS0xLjE0IDMuMS0xLjE0IDYuNmMwIDMuNS4zOCA0LjU1IDEuMTQgNi42NmExOSAxOSAwIDAgMCAzLjIyIDUuNjFtMy0yNy41NGgyNC42YTE5IDE5IDAgMCAwLTUuNjctMy4yMlEzOC41IDE1LjM3IDM1IDE1LjM2Yy0zLjUgMC00LjU0LjM5LTYuNjUgMS4xNWExOSAxOSAwIDAgMC01LjYyIDMuMjJNMzUgNDAuNDZsOC4yNC0xNi4zN0gyNi44MnptMi4xOCA1LjQ1aDguNzNWMjguNDZ6bS0xMy4wOSAwaDguNzNsLTguNzMtMTcuNDV6TTM1IDU0LjY0YTE5LjQgMTkuNCAwIDAgMCAxMi4zMy00LjM3aC0yNC42YTE5IDE5IDAgMCAwIDUuNjEgMy4yMnEzLjE2IDEuMTQgNi42NiAxLjE1bTE1LjI3LTcuMzdhMTkgMTkgMCAwIDAgMy4yMi01LjYxcTEuMTQtMy4xNiAxLjE0LTYuNjZjMC0zLjUtLjM4LTQuNTMtMS4xNC02LjZxLTEuMTQtMy4xNi0zLjIyLTUuNjd6Ii8+PC9zdmc+Cg==";

export type MaterialDesignLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Material Design, brand colour #00639B. */
export function MaterialDesignLogo({ size = 48, alt = "Material Design", style, ...props }: MaterialDesignLogoProps) {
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

export default MaterialDesignLogo;
