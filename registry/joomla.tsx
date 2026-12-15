// Joomla logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OCI+PHBhdGggZmlsbD0iI2Y5YWU0MSIgZD0iTTI1NS42NyAzNS41NmEzMy43IDMzLjcgMCAwIDAtNjcuMDQtNC43NmwtLjM0LS4xOGMtMjcuNTYtMTIuNDMtNTAuNzcgOS41OC01MC43NyA5LjU4bC02MS4zOSA2MS43IDI0LjI2IDIzLjM1IDQ5LjQxLTQ4LjU0YzIzLjA4LTIzLjA4IDM1LjY0LTcuNDYgMzUuNjQtNy40NiAxNy4zNyAxNC42OC42IDMyLjA1LjYgMzIuMDVsMjQuODYgMjMuOTZjMjAuMy0yMS45MyAyMS40Ny00MS4wNiAxNS4zLTU2LjI4YTMzLjcgMzMuNyAwIDAgMCAyOS40Ny0zMy40MiIvPjxwYXRoIGZpbGw9IiNlZTQwMzUiIGQ9Im0yMjYuNTEgMTkwLjUuMTgtLjMzYzEyLjQzLTI3LjU2LTkuNTgtNTAuNzctOS41OC01MC43N2wtNjEuNy02MS4zOS0yMy4zNSAyNC4yNiA0OC41NCA0OS40MWMyMy4wOCAyMy4wOCA3LjQ2IDM1LjY0IDcuNDYgMzUuNjQtMTQuNjcgMTcuMzctMzIuMDQuNi0zMi4wNC42bC0yMy45NiAyNC44NmMyMS45MiAyMC4zIDQxLjA1IDIxLjQ3IDU2LjI3IDE1LjNhMzMuNyAzMy43IDAgMSAwIDM4LjE4LTM3LjU3Ii8+PHBhdGggZmlsbD0iIzRmOTFjZCIgZD0ibTE1NS45NCAxMzMuMDQtNDkuNDEgNDguNTVjLTIzLjA4IDIzLjA3LTM1LjY0IDcuNDUtMzUuNjQgNy40NS0xNy4zNy0xNC42Ny0uNi0zMi4wNC0uNi0zMi4wNGwtMjQuODUtMjMuOTZjLTIwLjMgMjEuOTItMjEuNDggNDEuMDYtMTUuMzEgNTYuMjhBMzMuNjkgMzMuNjkgMCAxIDAgNjcuNyAyMjcuNWwuMzUuMThjMjcuNTUgMTIuNDMgNTAuNzYtOS41OSA1MC43Ni05LjU5bDYxLjM5LTYxLjd6Ii8+PHBhdGggZmlsbD0iIzdhYzA0MyIgZD0iTTc1LjczIDEwNi42MWMtMjMuMDgtMjMuMDctNy40Ni0zNS42NC03LjQ2LTM1LjY0IDE0LjY3LTE3LjM3IDMyLjA0LS42IDMyLjA0LS42bDIzLjk2LTI0Ljg1QzEwMi4zNSAyNS4yMiA4My4yMiAyNC4wNSA2OCAzMC4yMmEzMy42OSAzMy42OSAwIDEgMC0zOC4xOCAzNy41N2wtLjE4LjM0Yy0xMi40MyAyNy41NSA5LjU4IDUwLjc2IDkuNTggNTAuNzZsNjEuNyA2MS40IDIzLjM1LTI0LjI2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNzE5IDE0Ljc1OSAxNC4yMiAxNy4yNmwtMi4zNyAyLjM3LS40NjIuNDY2YTUuMzMgNS4zMyAwIDAgMS01LjA0NyAxLjM5NyAzLjIxIDMuMjEgMCAxIDEtMy44NzItMy44NDQgNS4zMiA1LjMyIDAgMCAxIDEuMzk2LTUuMDhsLjE3OS0uMTggMi4zNyAyLjM3LS4xODQuMTgxYTEuOTc0IDEuOTc0IDAgMCAwIDAgMi43ODljLjc3MS43OCAyLjAyMi43OCAyLjc4NyAwbC40NjUtLjQ2NSAyLjM2Ny0yLjM3MSAyLjUwMi0yLjUwNnptLjkyNCA2LjY1MmE1LjMyIDUuMzIgMCAwIDEtNS4zMjgtMS4zMThsLS4xOC0uMTg1IDIuMzY1LTIuMzY5LjE4LjE4NGExLjk3NCAxLjk3NCAwIDAgMCAyLjc4NyAwIDEuOTY1IDEuOTY1IDAgMCAwLS4wMDQtMi43ODFsLS40NjYtLjQ2NS0yLjM2NS0yLjM3LTIuNTAyLTIuNTAzIDIuMzctMi4zNjkgMi40OTkgMi41MDUgMi4zNjcgMi4zNy40NjQuNDY0YTUuMjggNS4yOCAwIDAgMSAxLjQxMSA1LjAyMUEzLjIxNSAzLjIxNSAwIDAgMSAyNCAyMC43NzVhMy4yMDQgMy4yMDQgMCAwIDEtMy4yMDkgMy4yMSAzLjE5IDMuMTkgMCAwIDEtMy4xMzUtMi41NjV6TTYuOTc1IDkuNDYxbDIuNTA4LTIuNTA1IDIuMzctMi4zNjkuNDYyLS40NjFBNS4zIDUuMyAwIDAgMSAxNy41OCAyLjc5IDMuMjE1IDMuMjE1IDAgMCAxIDIwLjc1OS4wMTVhMy4yMTEgMy4yMTEgMCAwIDEgLjQyMSA2LjM5NSA1LjMxIDUuMzEgMCAwIDEtMS4zNSA1LjIzNGwtLjE4Mi4xODQtMi4zNjktMi4zNjkuMTg0LS4xODRhMS45NjcgMS45NjcgMCAxIDAtMi43ODEtMi43OGwtLjQ2Mi40NjEtMi4zNyAyLjM2OS0yLjUwNSAyLjUwMnptLTIuNjUzIDIuNjQ3LS40NjEtLjQ2MmE1LjMxIDUuMzEgMCAwIDEtMS4zMzItNS4yODhBMy4yMiAzLjIyIDAgMCAxIC4wMyAzLjIyNEMuMDMgMS40NTQgMS40Ny4wMTUgMy4yNC4wMTVhMy4yMTUgMy4yMTUgMCAwIDEgMy4xNyAyLjY5MSA1LjMyIDUuMzIgMCAwIDEgNC45NzkgMS40MTVsLjE4NC4xODUtMi4zNyAyLjM3LS4xODMtLjE4MWExLjk3NyAxLjk3NyAwIDAgMC0yLjc4NSAwIDEuOTc3IDEuOTc3IDAgMCAwLS4wMDUgMi43OWwuNDY1LjQ2NiAyLjM3IDIuMzY5IDIuNTA1IDIuNTA1LTIuMzY3IDIuMzctMi41MS0yLjUwNS0yLjM3MS0yLjM3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type JoomlaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Joomla, brand colour #5091CD. */
export function JoomlaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Joomla", style, ...props }: JoomlaLogoProps) {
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

export default JoomlaLogo;
