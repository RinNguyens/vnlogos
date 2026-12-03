// Lodash logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBmaWxsPSIjMDAwIiBkPSJNLjM4OCAwSDI0LjE4djE1Ny44OTNoOTQuMDg3djE5LjQ2NkguMzg3em0xODIuNzY2IDQ2LjUwM2MxNi4yMjItMi4xNjMgMzMuNTI2IDEuMDgxIDQ2LjUwMyAxMS44OTYgMTQuMDYgOS43MzMgMjEuNjMgMjcuMDM2IDIyLjcxIDQzLjI1OCAyLjE2NCAxOS40NjYgMCAzOC45MzMtMTAuODE0IDU1LjE1NS05LjczMyAxMi45NzctMjQuODczIDIxLjYyOS00Mi4xNzcgMjIuNzEtMTYuMjIyIDIuMTYzLTM0LjYwNi0xLjA4MS00OC42NjUtMTEuODk2LTEyLjk3OC0xMC44MTQtMTkuNDY3LTI3LjAzNi0yMS42My00My4yNTgtMi4xNjItMTcuMzA0IDAtMzYuNzcgMTAuODE1LTUxLjkxIDguNjUyLTE1LjE0IDI1Ljk1NS0yNC44NzQgNDMuMjU4LTI1Ljk1NW0zLjI0NSAxOC4zODVjMTAuODE0LTEuMDgyIDIyLjcxIDIuMTYyIDMxLjM2MiA5LjczMyA3LjU3IDguNjUxIDExLjg5NiAxOS40NjYgMTIuOTc4IDMwLjI4IDEuMDgxIDExLjg5NyAwIDI0Ljg3NC01LjQwOCAzNS42ODktNS40MDcgMTAuODE0LTE1LjE0IDE4LjM4NS0yNy4wMzYgMjAuNTQ3LTEwLjgxNSAyLjE2My0yMi43MS0xLjA4MS0zMC4yODEtNy41Ny04LjY1Mi02LjQ4OS0xNC4wNTktMTYuMjIyLTE2LjIyMi0yNS45NTUtMi4xNjMtMTQuMDU5LTEuMDgxLTI4LjExOCA0LjMyNi00MS4wOTUgNS40MDctMTEuODk2IDE3LjMwMy0yMC41NDggMzAuMjgtMjEuNjMiLz48cGF0aCBmaWxsPSIjMzQ5MmZmIiBkPSJNLjM4OCAyMDUuNDc3aDI1NS4yMjR2MjcuMDM3SC4zODh6Ii8+PC9nPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNLjM4OCAwSDI0LjE4djE1Ny44OTNoOTQuMDg3djE5LjQ2NkguMzg3em0xODIuNzY2IDQ2LjUwM2MxNi4yMjItMi4xNjMgMzMuNTI2IDEuMDgxIDQ2LjUwMyAxMS44OTYgMTQuMDYgOS43MzMgMjEuNjMgMjcuMDM2IDIyLjcxIDQzLjI1OCAyLjE2NCAxOS40NjYgMCAzOC45MzMtMTAuODE0IDU1LjE1NS05LjczMyAxMi45NzctMjQuODczIDIxLjYyOS00Mi4xNzcgMjIuNzEtMTYuMjIyIDIuMTYzLTM0LjYwNi0xLjA4MS00OC42NjUtMTEuODk2LTEyLjk3OC0xMC44MTQtMTkuNDY3LTI3LjAzNi0yMS42My00My4yNTgtMi4xNjItMTcuMzA0IDAtMzYuNzcgMTAuODE1LTUxLjkxIDguNjUyLTE1LjE0IDI1Ljk1NS0yNC44NzQgNDMuMjU4LTI1Ljk1NW0zLjI0NSAxOC4zODVjMTAuODE0LTEuMDgyIDIyLjcxIDIuMTYyIDMxLjM2MiA5LjczMyA3LjU3IDguNjUxIDExLjg5NiAxOS40NjYgMTIuOTc4IDMwLjI4IDEuMDgxIDExLjg5NyAwIDI0Ljg3NC01LjQwOCAzNS42ODktNS40MDcgMTAuODE0LTE1LjE0IDE4LjM4NS0yNy4wMzYgMjAuNTQ3LTEwLjgxNSAyLjE2My0yMi43MS0xLjA4MS0zMC4yODEtNy41Ny04LjY1Mi02LjQ4OS0xNC4wNTktMTYuMjIyLTE2LjIyMi0yNS45NTUtMi4xNjMtMTQuMDU5LTEuMDgxLTI4LjExOCA0LjMyNi00MS4wOTUgNS40MDctMTEuODk2IDE3LjMwMy0yMC41NDggMzAuMjgtMjEuNjMiLz48cGF0aCBmaWxsPSIjMzQ5MmZmIiBkPSJNLjM4OCAyMDUuNDc3aDI1NS4yMjR2MjcuMDM3SC4zODh6Ii8+PC9nPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAyMC4yNTNoMjR2Mi41NDJIMHpNMTguMDYxIDUuMjEybC4yMjMuMDMxYzEuOTMzLS4wNzEgMy44ODUgMS4wMDYgNC44ODIgMi42NzQuODQ0IDEuNTY2Ljk3NiAzLjQ1OC43MTIgNS4xODctLjIwNCAxLjY1Ny0xLjE0OSAzLjIzNC0yLjY0NCA0LjAyNy0yLjE3NyAxLjEzOS01LjA4NSAxLjAxNy03LjAxNy0uNTktMS45OTQtMS45NDItMi40NjEtNS4xMzYtMS40NDQtNy42NzguNzExLTIuMjA3IDMtMy42NjEgNS4yODgtMy42M3ptLjIzNCAxLjhoLS4xODNjLTEuNDI0LS4wMy0yLjc3Ny45MTUtMy4yODUgMi4yMzctLjczMiAxLjgzMS0uNzMyIDQuMTcuNjkxIDUuNjk1IDEuMTcgMS40MzQgMy40NTggMS41OTcgNC44ODIuNDM4IDEuNTI1LTEuMzEyIDEuODMtMy41OSAxLjMyMi01LjQ1MS0uMjc1LTEuNjQ4LTEuNzgtMi45MjktMy40NTgtMi45Mjl6TTAgMS4yMDVoMi4yMzd2MTQuODQ3aDguODQ4djEuODMxSDB6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LodashLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Lodash, brand colour #3492FF. */
export function LodashLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Lodash", style, ...props }: LodashLogoProps) {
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

export default LodashLogo;
