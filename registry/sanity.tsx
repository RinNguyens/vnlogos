// Sanity logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDEwNCI+PHBhdGggZmlsbD0iI2YzNzM2OCIgZD0iTTM4MS40NiAzNi45OXY2NC44M2gtMjAuODhWMjYuODN6Ii8+PHBhdGggZmlsbD0iI2Y3YTE5OSIgZD0ibTg1Ljg3IDg5Ljc4IDE1LjY2IDEzLjY0IDY2LTM0LjM4LTYuODItMTYuMzl6bTI3NC43LTQxLjc3IDUzLjEtMjcuNTYtOS0xNS41Mi00NC4xIDIxLjl6Ii8+PHBhdGggZmlsbD0iI2YzNzM2OCIgZD0iTTIxMS4xOCAzMS45MXY2OS45MWgtMjAuMDFWMi4xOHpNODUuODYgODkuNzhsMTUuNjcgMTMuNjNMMTMxLjcgMjhsLTkuNzItMjUuODF6Ii8+PHBhdGggZmlsbD0iI2YwNDkzOSIgZD0iTTEyMS45OCAyLjE4aDIwLjZsMzguMTQgOTkuNjRoLTIxLjE3em05Mi4yNSAwIDQzLjk1IDY4LjAydjMxLjYyTDE5MS4xNyAyLjE4em04MS42NiAwaDIwLjc0djk5LjY0aC0yMC43NHptNjQuNjkgMTguMjdoLTMxLjkxVjIuMThoNzQuNGwxMC42IDE4LjI3eiIvPjxwYXRoIGZpbGw9IiNmN2ExOTkiIGQ9Ik00NzUuMDEgNjMuOTZ2MzcuODZoLTIwLjZWNjMuOTYiLz48cGF0aCBmaWxsPSIjZjA0OTM5IiBkPSJtNDg5LjIzIDIuMTgtMzQuODEgNjEuNzhoMjAuNmwzNi4xMS02MS43OHoiLz48cGF0aCBmaWxsPSIjZjM3MzY4IiBkPSJNNDU0LjQyIDYzLjk2IDQxOC40NSAyLjE4aDIyLjYybDI0LjIzIDQyLjM1eiIvPjxwYXRoIGZpbGw9IiNmMDQ5MzkiIGQ9Ik04LjU2IDEzLjc4YzAgMTMuNzggOC41NiAyMi4wNSAyNS42NyAyNi40bDE4LjEzIDQuMmMxNi4yNSAzLjc3IDI2LjEgMTMuMDYgMjYuMSAyOC4xNGEyOS4yIDI5LjIgMCAwIDEtNS45NCAxOC4xM2MwLTE1LjA4LTcuODMtMjMuMi0yNi41NC0yOC4xNGwtMTcuODQtNC4wNkMxMy43OCA1NS4yNiAyLjc2IDQ3LjU3IDIuNzYgMzEuMThjMC02LjIzIDIuMDMtMTIuNDcgNS44LTE3LjQiLz48cGF0aCBmaWxsPSIjZjM3MzY4IiBkPSJNMjU4LjE4IDY1LjEyVjIuMThoMjAuMDF2OTkuNjRoLTIwLjAxek02MS4zNSA2OC43NWM3LjY5IDQuOTMgMTEuMTcgMTEuOSAxMS4xNyAyMS45LTYuNTMgOC4yNy0xNy43IDEyLjc2LTMwLjkgMTIuNzYtMjIuMTggMC0zOC0xMS4wMi00MS4zMy0zMC4wMmgyMS4zMmMyLjc2IDguNyAxMCAxMi43NyAxOS44NyAxMi43NyAxMS43NS4xNCAxOS43My02LjI0IDE5Ljg3LTE3LjQxTTguNTUgMTMuNjNDMTQuOCA1LjUxIDI1LjU0LjU4IDM4LjU5LjU4YzIyLjc3IDAgMzUuODMgMTIuMDQgMzkuMTYgMjguODZoLTIwLjZjLTIuMzEtNi42Ny03Ljk3LTExLjg5LTE4LjI3LTExLjg5LTExLjE3LjE1LTE4LjcgNi41My0xOS4xNCAxNi42OC03LjQ4LTQuMTItMTEuNDYtMTIuMTgtMTEuMTctMjAuNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDEwNCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMzgxLjUgMzd2NjQuOGgtMjF2LTc1eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTg1LjkgODkuOCAxNS42IDEzLjYgNjYtMzQuNC02LjgtMTYuM3pNMzYwLjYgNDhsNTMtMjcuNS05LTE1LjYtNDQgMjJ6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjExLjIgMzJ2NjkuOGgtMjBWMi4yek04NS45IDg5LjdsMTUuNiAxMy42TDEzMS43IDI4IDEyMiAyLjJ6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTIyIDIuMmgyMC42bDM4LjEgOTkuNmgtMjEuMnptOTIuMiAwIDQ0IDY4djMxLjZsLTY3LTk5LjZ6bTgxLjcgMGgyMC43djk5LjZIMjk2em02NC43IDE4LjNoLTMyVjIuMmg3NC41bDEwLjYgMTguM3pNNDc1IDY0djM3LjhoLTIwLjZWNjRtMzQuOC02MS44TDQ1NC40IDY0SDQ3NWwzNi4xLTYxLjh6TTQ1NC40IDY0bC0zNi02MS44aDIyLjdsMjQuMiA0Mi4zek04LjYgMTMuOGMwIDEzLjggOC41IDIyIDI1LjYgMjYuNGwxOC4yIDQuMmMxNi4yIDMuOCAyNiAxMyAyNiAyOC4xLjIgNi41LTIgMTMtNS45IDE4LjIgMC0xNS4xLTcuOC0yMy4zLTI2LjUtMjguMmwtMTcuOS00Yy0xNC4zLTMuMi0yNS4zLTExLTI1LjMtMjcuMyAwLTYuMyAyLTEyLjUgNS44LTE3LjQiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yNTguMiA2NS4xdi02M2gyMHY5OS43aC0yMHpNNjEuNCA2OC44YzcuNiA0LjkgMTEuMSAxMS44IDExLjEgMjEuOS02LjUgOC4yLTE3LjcgMTIuNy0zMC45IDEyLjctMjIuMiAwLTM4LTExLTQxLjMtMzBoMjEuM2MyLjggOC43IDEwIDEyLjggMTkuOSAxMi44IDExLjcuMSAxOS43LTYuMyAxOS45LTE3LjRNOC42IDEzLjZjNi4yLTggMTctMTMgMzAtMTMgMjIuOCAwIDM1LjggMTIgMzkuMSAyOC44SDU3LjFjLTIuMy02LjYtOC0xMS44LTE4LjItMTEuOC0xMS4yLjEtMTguNyA2LjUtMTkuMiAxNi42QTIyIDIyIDAgMCAxIDguNiAxMy42Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SanityLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sanity, brand colour #F37368. */
export function SanityLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sanity", style, ...props }: SanityLogoProps) {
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

export default SanityLogo;
