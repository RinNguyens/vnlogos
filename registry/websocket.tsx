// WebSocket logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHBhdGggZmlsbD0iIzIzMWYyMCIgZD0iTTE5Mi40NCAxNDQuNjQ1aDMxLjc4VjY4LjMzOWwtMzUuODA1LTM1LjgwNC0yMi40NzIgMjIuNDcyIDI2LjQ5NyAyNi40OTd6bTMxLjg2NCAxNS45MzFIMTEzLjQ1Mkw4Ni45NTQgMTM0LjA4bDExLjIzNy0xMS4yMzYgMjEuODg1IDIxLjg4NWg0NS4wMjhsLTQ0LjM1Ny00NC40NDEgMTEuMzItMTEuMzIgNDQuMzU3IDQ0LjM1OHYtNDUuMDNsLTIxLjgwMS0yMS44MDEgMTEuMTUyLTExLjE1M0wxMTAuNjg1IDBIMGwzMS42OTYgMzEuNjk2di4wODRoNjUuNzRsMjMuMjI3IDIzLjIyNy0zMy45NiAzMy45Nkw2My40NzYgNjUuNzRWNDcuNzEyaC0zMS43OHYzMS4xOTNsNTUuMDA3IDU1LjAwN0w2NC4zMTQgMTU2LjNsMzUuODA1IDM1LjgwNUgyNTZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTE5Mi40NCAxNDQuNjQ1aDMxLjc4VjY4LjMzOWwtMzUuODA1LTM1LjgwNC0yMi40NzIgMjIuNDcyIDI2LjQ5NyAyNi40OTd6bTMxLjg2NCAxNS45MzFIMTEzLjQ1Mkw4Ni45NTQgMTM0LjA4bDExLjIzNy0xMS4yMzYgMjEuODg1IDIxLjg4NWg0NS4wMjhsLTQ0LjM1Ny00NC40NDEgMTEuMzItMTEuMzIgNDQuMzU3IDQ0LjM1OHYtNDUuMDNsLTIxLjgwMS0yMS44MDEgMTEuMTUyLTExLjE1M0wxMTAuNjg1IDBIMGwzMS42OTYgMzEuNjk2di4wODRoNjUuNzRsMjMuMjI3IDIzLjIyNy0zMy45NiAzMy45Nkw2My40NzYgNjUuNzRWNDcuNzEyaC0zMS43OHYzMS4xOTNsNTUuMDA3IDU1LjAwN0w2NC4zMTQgMTU2LjNsMzUuODA1IDM1LjgwNUgyNTZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTkyLjQ0IDE0NC42NDVoMzEuNzhWNjguMzM5bC0zNS44MDUtMzUuODA0LTIyLjQ3MiAyMi40NzIgMjYuNDk3IDI2LjQ5N3ptMzEuODY0IDE1LjkzMUgxMTMuNDUyTDg2Ljk1NCAxMzQuMDhsMTEuMjM3LTExLjIzNiAyMS44ODUgMjEuODg1aDQ1LjAyOGwtNDQuMzU3LTQ0LjQ0MSAxMS4zMi0xMS4zMiA0NC4zNTcgNDQuMzU4di00NS4wM2wtMjEuODAxLTIxLjgwMSAxMS4xNTItMTEuMTUzTDExMC42ODUgMEgwbDMxLjY5NiAzMS42OTZ2LjA4NGg2NS43NGwyMy4yMjcgMjMuMjI3LTMzLjk2IDMzLjk2TDYzLjQ3NiA2NS43NFY0Ny43MTJoLTMxLjc4djMxLjE5M2w1NS4wMDcgNTUuMDA3TDY0LjMxNCAxNTYuM2wzNS44MDUgMzUuODA1SDI1NnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type WebsocketLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WebSocket. */
export function WebsocketLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WebSocket", style, ...props }: WebsocketLogoProps) {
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

export default WebsocketLogo;
