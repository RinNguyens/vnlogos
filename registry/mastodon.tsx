// Mastodon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NCI+PHBhdGggZmlsbD0iIzMwODhkNCIgZD0iTTI0OS44NzQgMTY0LjA4NWMtMy43NTMgMTkuMzA3LTMzLjYxMyA0MC40MzgtNjcuOTA4IDQ0LjUzMy0xNy44ODMgMi4xMzQtMzUuNDkgNC4wOTUtNTQuMjY2IDMuMjM0LTMwLjcwNS0xLjQwNy01NC45MzMtNy4zMy01NC45MzMtNy4zMyAwIDIuOTkuMTg0IDUuODM2LjU1MyA4LjQ5OCAzLjk5MiAzMC4zMDIgMzAuMDQ3IDMyLjExOCA1NC43MjggMzIuOTY0IDI0LjkxMi44NTIgNDcuMDk0LTYuMTQyIDQ3LjA5NC02LjE0MmwxLjAyMyAyMi41MjFzLTE3LjQyNSA5LjM1Ny00OC40NjUgMTEuMDc4Yy0xNy4xMTYuOTQtMzguMzY5LS40My02My4xMjItNi45ODMtNTMuNjg2LTE0LjIxLTYyLjkyLTcxLjQzNi02NC4zMzItMTI5LjUwMi0uNDMtMTcuMjQtLjE2NS0zMy40OTctLjE2NS00Ny4wOTQgMC01OS4zNzUgMzguOTAzLTc2Ljc3OSAzOC45MDMtNzYuNzc5QzU4LjYgNC4wNzQgOTIuMjU5LjI4NiAxMjcuMjUgMGguODZjMzQuOTkxLjI4NiA2OC42NzMgNC4wNzQgODguMjg3IDEzLjA4MyAwIDAgMzguOTAxIDE3LjQwNCAzOC45MDEgNzYuNzggMCAwIC40ODggNDMuODA3LTUuNDI1IDc0LjIyMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMDkuNDEzIDk0LjQ2OXY3MS44OTRIMTgwLjkzVjk2LjU4MmMwLTE0LjcxLTYuMTktMjIuMTc2LTE4LjU3LTIyLjE3Ni0xMy42ODcgMC0yMC41NDcgOC44NTctMjAuNTQ3IDI2LjM3djM4LjE5NWgtMjguMzE1di0zOC4xOTVjMC0xNy41MTMtNi44NjItMjYuMzctMjAuNTUtMjYuMzctMTIuMzc5IDAtMTguNTY4IDcuNDY2LTE4LjU2OCAyMi4xNzZ2NjkuNzhINDUuODk3Vjk0LjQ3YzAtMTQuNjk0IDMuNzQxLTI2LjM3IDExLjI1Ni0zNS4wMDkgNy43NS04LjYzOCAxNy44OTgtMTMuMDY2IDMwLjQ5Ni0xMy4wNjYgMTQuNTc1IDAgMjUuNjEzIDUuNjAyIDMyLjkxMSAxNi44MDhsNy4wOTUgMTEuODkzIDcuMDk2LTExLjg5M2M3LjI5Ni0xMS4yMDYgMTguMzM0LTE2LjgwOCAzMi45MTEtMTYuODA4IDEyLjU5NyAwIDIyLjc0NSA0LjQyOCAzMC40OTYgMTMuMDY2IDcuNTEzIDguNjM5IDExLjI1NSAyMC4zMTUgMTEuMjU1IDM1LjAwOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuMjY4IDUuMzEzYy0uMzUtMi41NzgtMi42MTctNC42MS01LjMwNC01LjAwNEMxNy41MS4yNDIgMTUuNzkyIDAgMTEuODEzIDBoLS4wM2MtMy45OCAwLTQuODM1LjI0Mi01LjI4OC4zMDlDMy44ODIuNjkyIDEuNDk2IDIuNTE4LjkxNyA1LjEyNy42NCA2LjQxMi42MSA3LjgzNy42NjEgOS4xNDNjLjA3NCAxLjg3NC4wODggMy43NDUuMjYgNS42MTEuMTE4IDEuMjQuMzI1IDIuNDcuNjIgMy42OC41NSAyLjIzNyAyLjc3NyA0LjA5OCA0Ljk2IDQuODU3IDIuMzM2Ljc5MiA0Ljg0OS45MjMgNy4yNTYuMzhxLjM5OC0uMDkyLjc4Ni0uMjEzYy41ODUtLjE4NCAxLjI3LS4zOSAxLjc3NC0uNzUzYS4wNi4wNiAwIDAgMCAuMDIzLS4wNDN2LTEuODA5YS4wNS4wNSAwIDAgMC0uMDItLjA0MS4wNS4wNSAwIDAgMC0uMDQ2LS4wMSAyMC4zIDIwLjMgMCAwIDEtNC43MDkuNTQ1Yy0yLjczIDAtMy40NjMtMS4yODQtMy42NzQtMS44MThhNS42IDUuNiAwIDAgMS0uMzE5LTEuNDMzLjA1My4wNTMgMCAwIDEgLjA2Ni0uMDU0YzEuNTE3LjM2MyAzLjA3Mi41NDYgNC42MzIuNTQ2LjM3NiAwIC43NSAwIDEuMTI1LS4wMSAxLjU3LS4wNDQgMy4yMjQtLjEyNCA0Ljc2OC0uNDIycS4wNTktLjAxMS4xMS0uMDI0YzIuNDM1LS40NjQgNC43NTMtMS45MiA0Ljk4OS01LjYwNC4wMDgtLjE0NS4wMy0xLjUyLjAzLTEuNjcuMDAyLS41MTIuMTY3LTMuNjMtLjAyNC01LjU0NW0tMy43NDggOS4xOTVoLTIuNTYxVjguMjljMC0xLjMwOS0uNTUtMS45NzYtMS42Ny0xLjk3Ni0xLjIzIDAtMS44NDYuNzktMS44NDYgMi4zNXYzLjQwM2gtMi41NDZWOC42NjNjMC0xLjU2LS42MTctMi4zNS0xLjg0OC0yLjM1LTEuMTEyIDAtMS42NjguNjY4LTEuNjcgMS45Nzd2Ni4yMThINC44MjJWOC4xMDJxMC0xLjk2NSAxLjAxMS0zLjEyYy42OTYtLjc3IDEuNjA4LTEuMTY0IDIuNzQtMS4xNjQgMS4zMTEgMCAyLjMwMi41IDIuOTYyIDEuNDk4bC42MzggMS4wNi42MzgtMS4wNmMuNjYtLjk5OSAxLjY1LTEuNDk4IDIuOTYtMS40OTggMS4xMyAwIDIuMDQzLjM5NSAyLjc0IDEuMTY0cTEuMDEyIDEuMTU1IDEuMDEyIDMuMTJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MastodonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mastodon, brand colour #6364FF. */
export function MastodonLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mastodon", style, ...props }: MastodonLogoProps) {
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

export default MastodonLogo;
