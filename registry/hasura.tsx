// Hasura logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PHRpdGxlPkhhc3VyYTwvdGl0bGU+PHBhdGggZmlsbD0iIzFlYjRkNCIgZD0iTTIzMy41IDIuMDU3YzEuNjA3LTIuNDcgNS4yMDctMi43OSA3LjE0Mi0uNTUyIDE0LjUzMSAxNi43OTQgMTkuMTk5IDYxLjgzNiAxMi4wNzUgODUuMzM1bC0uMzQ5IDEuMTAzYy0yLjUzIDcuNzAxLTMuMjQ0IDE1Ljg0LTEuNzg1IDIzLjc0NWwuNTkxIDMuMjE1LjU3IDMuMzI1YzEuMDE0IDYuMTU2IDEuODEzIDEyLjU0MiAxLjgxMyAxNy4zOCAwIDY3LjcyMS01Ni4yMTYgMTIyLjY1Mi0xMjUuNTg3IDEyMi42NTItNjkuMzQxIDAtMTI1LjU4OC01NC45MDItMTI1LjU4OC0xMjIuNjUyIDAtNS4yNzguOTUyLTEyLjM5OCAyLjA5NS0xOS4wNTJsLjU4NC0zLjI3OHEuMTQ4LS44MDUuMjk3LTEuNTljMS40LTcuNDQuODc2LTE1LjA4Ny0xLjI5OS0yMi4zODJsLS40MjctMS4zNjNDLTMuOTg3IDY0LjgwNy41OTYgMTguNTk1IDE1LjM1NyAxLjUwNWMxLjgzMy0yLjA5MyA1LjE2MS0xLjk0MiA2Ljg3My4xOGwuMjcuMzcyTDQwLjY4MyAyOS45M2M0LjUyNCA1LjU1MSAxMi42MTkgNi44NTkgMTguNjkgMi45NjQgMTkuNzMtMTIuNjE0IDQzLjMtMTkuOTM4IDY4LjYyNy0xOS45MzhzNDguODk1IDcuMzI0IDY4LjYyNiAxOS45MzhjNS44OTkgMy43NjUgMTMuNjYgMi42OTYgMTguMjMtMi40MmwuNDYxLS41NDR6TTEyOCA0MC45NzRjLTE0Ljg4IDAtMjguOTg3IDMuMjU1LTQxLjU3NSA5LjEyNy0zMS4zOTcgMTQuNTMyLTUzLjU5OCA0NS4wMi01NS41MzMgODAuNzExYTk2IDk2IDAgMCAwLS4xNDggNS4wODdjMCA1Mi4zNzQgNDMuNTk4IDk0Ljk4MyA5Ny4yMjYgOTQuOTgzczk3LjI1Ni00Mi42MDkgOTcuMjg2LTk0Ljk1NGMwLTEuNjg2LS4wNi0zLjQtLjE0OS01LjA4Ni0xLjkzNS0zNS42NjMtMjQuMTM1LTY2LjE4LTU1LjUzMi04MC43MTMtMTIuNjE5LTUuOS0yNi42OTUtOS4xNTUtNDEuNTc1LTkuMTU1bS02LjQ2IDUyLjk4NGMuODYgMCAxLjY3NC4zNzggMi4yMDMgMS4wMzhsLjIwOS4zIDIxLjMwOCAzNS4wOCAyNC44NSA0Mi4wODZhMi41OSAyLjU5IDAgMCAxIDAgMi43MDNjLS40MTcuNzM4LTEuMTc2IDEuMjMtMi4wMzcgMS4zNDJsLS4zNzQuMDI0aC0yMC4yMDdjLS44NiAwLTEuNjczLS40LTIuMjAyLTEuMDY1bC0uMjA5LS4zMDEtMTMuMjczLTIyLjQ2OC0xNC43OSAyMi41NTRhMi43NyAyLjc3IDAgMCAxLTEuOTk4IDEuMjNsLS4zNTQuMDJIOTQuMTYxYy0xLjA0MSAwLTEuOTk0LS41NTItMi40Ny0xLjQyNGEyLjcgMi43IDAgMCAxLS4wNjgtMi40NjNsLjE4Ny0uMzI2IDI3LjM1LTQwLjc1LTIwLjM4Ni0zMy40NTNjLS41MDYtLjg0My0uNTM1LTEuODg5LS4wMy0yLjczMmEyLjggMi44IDAgMCAxIDIuMDY2LTEuMzdsLjM3NS0uMDI1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNTU4IDguMTcyYy43MDctMi4xNTIuMjgyLTYuNDQ3LTEuMDktOC4wMzJhLjQyLjQyIDAgMCAwLS42NjQuMDUxbC0xLjY5IDIuNTlhMS4zMiAxLjMyIDAgMCAxLTEuNzM3LjI3NkMxNi41NDQgMS44ODUgMTQuMzU0IDEuMjA0IDEyIDEuMjA0cy00LjU0NC42OC02LjM3OCAxLjg1M2ExLjMyNiAxLjMyNiAwIDAgMS0xLjczNi0uMjc2TDIuMTk2LjE5MUEuNDIuNDIgMCAwIDAgMS41MzIuMTRDLjE2IDEuNzI4LS4yNjUgNi4wMjMuNDQyIDguMTcyYy4yMzYuNzE2LjMgMS40NzIuMTYgMi4yMDctLjEzNy43My0uMjc2IDEuNjEtLjI3NiAyLjIyM0MuMzI2IDE4Ljg5OCA1LjU1MyAyNCAxMS45OTcgMjRjNi40NDcgMCAxMS42NzEtNS4xMDUgMTEuNjcxLTExLjM5OCAwLS42MTMtLjEzOC0xLjQ5NC0uMjc2LTIuMjIzYTQuNSA0LjUgMCAwIDEgLjE2Ni0yLjIwN20tMTEuNTYgMTMuMjg0Yy00Ljk4NCAwLTkuMDM2LTMuOTYtOS4wMzYtOC44MjdxMC0uMjM5LjAxNC0uNDczYy4xOC0zLjMxNiAyLjI0My02LjE1IDUuMTYtNy41IDEuMTctLjU0NiAyLjQ4MS0uODQ4IDMuODY0LS44NDhzMi42OS4zMDIgMy44NjQuODVjMi45MTcgMS4zNTEgNC45OCA0LjE4NyA1LjE2IDcuNTAxcS4wMTMuMjM2LjAxNC40NzNjLS4wMDMgNC44NjQtNC4wNTcgOC44MjQtOS4wNCA4LjgyNG0zLjkxNS01LjQzLTIuMzEtMy45MS0xLjk4LTMuMjZhLjI2LjI2IDAgMCAwLS4yMjMtLjEyNUg5LjUwOGEuMjYuMjYgMCAwIDAtLjIyNy4xMy4yNS4yNSAwIDAgMCAuMDAzLjI1NGwxLjg5NSAzLjEwOS0yLjU0MiAzLjc4N2EuMjUuMjUgMCAwIDAtLjAxMS4yNTkuMjYuMjYgMCAwIDAgLjIzLjEzMmgxLjkwNWEuMjYuMjYgMCAwIDAgLjIxOC0uMTE2bDEuMzc1LTIuMDk2IDEuMjMzIDIuMDg4YS4yNi4yNiAwIDAgMCAuMjI0LjEyN2gxLjg3OGMuMDk0IDAgLjE4LS4wNDkuMjI0LS4xMjdhLjI0LjI0IDAgMCAwIDAtLjI1MXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type HasuraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hasura, brand colour #1EB4D4. */
export function HasuraLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hasura", style, ...props }: HasuraLogoProps) {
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

export default HasuraLogo;
