// Appwrite logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE3MSI+PHRpdGxlPkFwcHdyaXRlPC90aXRsZT48cGF0aCBmaWxsPSIjZjAyZTY1IiBkPSJNMTI4LjAxOSAxMS40OThDMTQwLjU3OSA0LjIwOSAxNTUuMTc0LjAzNiAxNzAuNzQzLjAzNiAyMTcuODMuMDM2IDI1NiAzOC4yMDYgMjU2IDg1LjI5M3MtMzguMTcgODUuMjU4LTg1LjI1NyA4NS4yNThjLTE1LjU2MyAwLTMwLjE1Mi00LjE3LTQyLjcxLTExLjQ1My0yOC43NjUgMTYuNjM1LTY1Ljg5IDE1LjUyNS05NC4wODItNS43NWE4NS4yNTcgODUuMjU3IDAgMCAxIDk0LjA2OC0xNDEuODVNMjkuODE1IDQzLjQxOWMtMjMuMTI2IDMwLjY0Ny0xNy4wMyA3NC4yMzggMTMuNjE2IDk3LjM2NXM3NC4yMzkgMTcuMDMgOTcuMzY2LTEzLjYxNmMxNS40OTEtMjAuNTMgMTcuODctNDYuODY3IDguNTQtNjguOTcyLTYuODUzLTE2LjEzMy0xOS42MjctMjkuMTQ0LTM1LjU5Ni0zNi4zMDVsLjAzNi0uMDM0Qzg0Ljg0MSA4LjgzOCA0OS43MzYgMTcuMDIxIDI5LjgxNSA0My40Mm02MS41NCAxMi4wMjhjMi42MSAwIDMuNDY0LjE1IDMuMzEzLjYtLjA3My4xNzEtLjI4OC45NjYtLjU3NiAyLjExOGwtLjExMS40NDhjLS4yODYgMS4xNi0uNjI4IDIuNjAyLS45NyA0LjEwOGExOTg2IDE5ODYgMCAwIDEtMi45ODUgMTIuNzFsLS4yMjUuOTQ3LTEuMTA2IDQuNjYzYy0xLjYwNSA2Ljc3NS0zLjYxMyAxNS40MDgtNC41MTggMTkuMTcxbC0xLjU1NSA2LjkyOGgtMy40NjRjLTEuOTA2IDAtMy40NjMtLjIwMy0zLjQ2My0uNDUyIDAtLjkwNCAxLjUwNi03LjczIDQuMDE4LTE4LjExOCAxLjMwMi01LjY3MiAzLjYxMS0xNS4yNTcgNS4wNjgtMjEuMzNhNTA0IDUwNCAwIDAgMSAyLjA2NC04LjU5MmwuMTA3LS40MjNjLjM2LTEuNDMyLjU5Ny0yLjMyOC42MzktMi40My4wOTgtLjE5OSAxLjgwNi0uMzQ4IDMuNzY0LS4zNDhNNjkuNDczIDcyLjUwOWMyLjMwOCAwIDQuMjE2LjE1IDQuMjE2LjM1MSAwIC4yNS0xLjgwOCAyLjM2MS00LjAxNSA0LjgyLTIuMjEgMi40MDktNC4wMTcgNC42NjYtNC4wMTcgNS4wMTggMCAuMyAxLjk1NyAyLjcxIDQuMzE4IDUuMjE3bDQuMzE2IDQuNjY5aC05LjEzNWwtMy4yMTItMy40MTJjLTEuNzU2LTEuODU3LTMuODE3LTQuMTE3LTQuNTY3LTUuMDJsLTEuMzU2LTEuNjA1IDQuNjE3LTUuMDIgNC42Ny01LjAxOFptMzUuMDgzIDAgNC41MTQgNC44N2MyLjUxIDIuNjU5IDQuNTE4IDUuMDE4IDQuNTE4IDUuMjY4IDAgLjMtMS45MDYgMi42MTItNC4yNjcgNS4yMmwtNC4yNjQgNC42NjctNC42NjguMDVoLTQuNjY2bDQuMTY0LTQuNTY4YzIuMzA4LTIuNDU5IDQuMjE2LTQuODE2IDQuMzE2LTUuMTY5LjE1LS42NS0yLjYxLTMuOTY1LTYuNTI3LTcuODc5LTEuMDUyLTEuMDU0LTEuOTA2LTIuMDA3LTEuOTA2LTIuMTU5IDAtLjE1IDEuOTU3LS4zIDQuNDE3LS4zeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMTcuMjkxdjUuMjlIMTAuNTU3QTEwLjU4IDEwLjU4IDAgMCAxIDAgMTIuNzE1di0xLjQzYy4wNDgtLjczNS4xNzQtMS40NjMuMzc0LTIuMTcxQzEuNjMgNC42NzMgNS43MTMgMS40MTkgMTAuNTU3IDEuNDE5czguOTI3IDMuMjU0IDEwLjE4MyA3LjY5NWgtNS43NDlhNS4yOCA1LjI4IDAgMCAwLTQuNDM0LTIuNDA0IDUuMjggNS4yOCAwIDAgMC00LjQzNCAyLjQwNEE1LjIzIDUuMjMgMCAwIDAgNS4yNjcgMTJhNS4yNyA1LjI3IDAgMCAwIDEuNjYgMy44NDggNS4yNyA1LjI3IDAgMCAwIDMuNjMgMS40NDN6bTAtNi43MzR2NS4yOTFoLTkuODEzQTUuMjggNS4yOCAwIDAgMCAxNS44NDggMTJjMC0uNS0uMDctLjk4NC0uMTk5LTEuNDQzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AppwriteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Appwrite, brand colour #FD366E. */
export function AppwriteLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Appwrite", style, ...props }: AppwriteLogoProps) {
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

export default AppwriteLogo;
