// Drupal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAwOWRkZSIgZD0iTTEyOC4wNSAwQzE5OC43Mi4wMiAyNTYgNTcuMzMgMjU2IDEyOHYuMDVjLS4wMiA3MC42OC01Ny4zNSAxMjcuOTctMTI4LjA1IDEyNy45NUM1Ny4yNyAyNTUuOTgtLjAyIDE5OC42NCAwIDEyNy45NVM1Ny4zNS0uMDIgMTI4LjA1IDBtLS42NiAzMi45MmMtMy41MSAxMy4zLTE1LjM2IDI1LjEyLTI3Ljc3IDM3LjUzLTE4LjU3IDE4LjYtMzkuNjcgMzkuNjctMzkuNjcgNzEuM2E2Ny41MyA2Ny41MyAwIDAgMCA2Ny4zNiA2Ny40NCA2Ny41IDY3LjUgMCAwIDAgNjcuNTMtNjcuNDVjMC0zMS42My0yMS4wNS01Mi42Ny0zOS42Ny03MS4zbC0xLjY2LTEuNjZjLTExLjgtMTEuOC0yMi43Ny0yMy4xNC0yNi4xMi0zNS44Nm0uOTIgMTAxYTM3NCAzNzQgMCAwIDEgMTcuNzUgMjAuMTVxLjU3LjcgMS4wNCAxLjVhMjMuMzMgMjMuMzMgMCAxIDEtMzYuMy0yLjUyYzQuOTctNS44NyAxMC45Ny0xMS42NCAxNy41LTE5LjE0bS0zMC44LTMwLjk0IDMuMjUgMy4wNyAxNS4xMSAxNS40NWExLjcgMS43IDAgMCAxIDAgMi4yN2wtMTUuOCAxNy40Ni01LjUyIDYuNzJhNDEgNDEgMCAwIDAtNS4zIDguMzVjLS4yLjUtLjY0Ljg3LTEuMTYuOThoLS41NWMtMS41NC0uMTMtMy4zLTIuOTUtMy4zLTIuOTVsLS4yOC0uNDNhMTkgMTkgMCAwIDEtMS0xLjc2bC0uMy0uNjRhNDAgNDAgMCAwIDEtLjUtMjEuNjVsLjItLjc0YTU2IDU2IDAgMCAxIDcuODMtMTYuNTkgMTA2IDEwNiAwIDAgMSA3LjMyLTkuNTVtMzAtMzEuMjNhMjk4IDI5OCAwIDAgMCAxMi44NCAxMy40M2wuMS4zYTE4MyAxODMgMCAwIDEgMjQuMTIgMjcuNDcgNTEgNTEgMCAwIDEgOS40NiAyOS4wMSA0NSA0NSAwIDAgMS0yLjAxIDEzLjI3bC0uMDcuMTdhMi43IDIuNyAwIDAgMS0yLjA3IDEuNjdoLS40M2E0IDQgMCAwIDEtMi4xOC0xLjc2bC0uNzItMS4wN2ExMTkgMTE5IDAgMCAwLTEyLjk3LTE2LjA0bC02LjE3LTYuNTEtMjAuNTQtMjEuNGMtMy40Ny0zLjM0LTkuNjctOS4zMi0xMi4yOC0xMi41OGEzIDMgMCAwIDAtLjMtLjUgMTEgMTEgMCAwIDEtMS42My0zLjIydi0uNjRhMTAuNiAxMC42IDAgMCAxIC44MS02LjE2IDExIDExIDAgMCAxIDIuMzItMy4yOWMzLjk4LTMuOTggNy45NS03Ljg3IDExLjcyLTEyLjE1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuNzggNS4xMUMxNC4wOSAzLjQyIDEyLjQ4IDEuODEgMTIgMGMtLjQ4IDEuODItMi4xIDMuNDMtMy43OCA1LjExLTIuNTMgMi41My01LjQgNS40LTUuNCA5LjdhOS4xOCA5LjE5IDAgMSAwIDE4LjM2IDBjMC00LjMtMi44Ny03LjE3LTUuNC05LjdNNi43MiAxNi45NWMtLjU2LS4wMS0yLjY0LTMuNiAxLjIxLTcuNDFsMi41NSAyLjc5YS4yMi4yMiAwIDAgMS0uMDEuMzJjLS42MS42My0zLjIgMy4yMy0zLjUzIDQuMTMtLjA2LjE4LS4xNi4xOC0uMjIuMTdNMTIgMjEuNjhhMy4xNiAzLjE2IDAgMCAxLTMuMTYtMy4xNiAzLjMgMy4zIDAgMCAxIC43OS0yLjA5Yy41Ny0uNyAyLjM3LTIuNjUgMi4zNy0yLjY1bDIuMzcgMi42NWEzIDMgMCAwIDEgLjc5IDIuMDlBMy4xNiAzLjE2IDAgMCAxIDEyIDIxLjY4bTYuMDUtNS4xM2MtLjA3LjE1LS4yMy40LS40NC40LS4zNy4wMi0uNC0uMTctLjY4LS41Ny0uNi0uOS01Ljg3LTYuNC02Ljg1LTcuNDYtLjg3LS45My0uMTItMS42LjIyLTEuOTRsMS43LTEuN3MzLjc3IDMuNTggNS4zNCA2LjAyIDEuMDIgNC41Ni43IDUuMjUiLz48L3N2Zz4K\") center / contain no-repeat";

export type DrupalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Drupal, brand colour #0678BE. */
export function DrupalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Drupal", style, ...props }: DrupalLogoProps) {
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

export default DrupalLogo;
