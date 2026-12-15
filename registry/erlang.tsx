// Erlang logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgyNTZ2MjI1SDB6Ii8+PGcgZmlsbD0iI2E5MDUzMyI+PHBhdGggZD0iTTQ0LjMgMTU5LjdhMTE0IDExNCAwIDAgMS0yOS43LTgwLjNjMC0yOSA5LTU0IDI0LjgtNzNoLTMzdjE1My4zem0xNzMuNyAwcTEyLjEtMTMuMSAyMi0zMC42bC0zNi42LTE4LjNjLTEyLjggMjAuOS0zMS41IDQwLTU3LjQgNDAuMi0zNy44LS4xLTUyLjYtMzIuNC01Mi41LTc0aDE0MWMuMi00LjYuMi02LjggMC05YTk2IDk2IDAgMCAwLTE3LjYtNjEuN2gzMS43djE1My40eiIvPjxwYXRoIGQ9Ik05NS44IDQxLjVBMzMuNiAzMy42IDAgMCAxIDEyOS41IDEwYzE3LjUgMCAzMC4yIDEyLjcgMzAuNiAzMS41eiIvPjwvZz48cGF0aCBkPSJNMjYuNCAxODUuN3YtNi40SDYuOFYyMTdoMTkuNnYtNi4zSDE0LjF2LTEwSDI2di02LjVIMTR2LTguNnptMzMuMyAxNS41YzUtLjcgNy42LTUuNiA3LjgtMTAuNS0uMi04LTUuNC0xMS40LTEyLjgtMTEuNGgtMTBWMjE3SDUydi0xNWw5LjEgMTVoOS4xem0tNy43LTE2aC45YzQgLjIgNyAxIDYuOCA2IC4yIDQuNC0yLjcgNS42LTYuOCA1LjRoLTF6bTQxLTZoLTcuM3YzOGgxNy44di02LjRIOTN6bTQ4IDMwLjIgMy4xIDcuN2g3LjhsLTE0LjItMzguN2gtNS45bC0xNSAzOC43aDcuN2wzLjItNy43em0tMS45LTZIMTMwbDQuMS0xNHptMjYuNSAxMy43aDcuN3YtMjUuNWwyMC4xIDI2LjVoNS41di0zOC44SDE5MXYyNS41bC0yMC0yNi40aC01LjV6bTY1LjItMjB2NS45aDguMmMtLjEgNC44LTQgOC44LTguNiA4LjctNy4zLjEtMTAuOS03LTExLTEzLjMuMS02LjIgMy43LTEzLjUgMTEtMTMuNiAzLjggMCA3IDIuNyA4LjYgNS45bDYuNC0zLjJhMTYgMTYgMCAwIDAtMTUtOS4xYy0xMS4zLS4xLTE4LjYgOS4yLTE4LjcgMjAgLjEgMTAuNiA3LjEgMjAgMTguMiAyMC4xIDEyLS4xIDE3LjUtOS43IDE3LjMtMjAuNXYtMXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNSI+PHBhdGggZmlsbD0iIzBhMGEwYSIgZD0iTTAgMGgyNTZ2MjI1SDB6Ii8+PGcgZmlsbD0iI2M3MDYzYyI+PHBhdGggZD0iTTQ0LjMgMTU5LjdhMTE0IDExNCAwIDAgMS0yOS43LTgwLjNjMC0yOSA5LTU0IDI0LjgtNzNoLTMzdjE1My4zem0xNzMuNyAwcTEyLjEtMTMuMSAyMi0zMC42bC0zNi42LTE4LjNjLTEyLjggMjAuOS0zMS41IDQwLTU3LjQgNDAuMi0zNy44LS4xLTUyLjYtMzIuNC01Mi41LTc0aDE0MWMuMi00LjYuMi02LjggMC05YTk2IDk2IDAgMCAwLTE3LjYtNjEuN2gzMS43djE1My40eiIvPjxwYXRoIGQ9Ik05NS44IDQxLjVBMzMuNiAzMy42IDAgMCAxIDEyOS41IDEwYzE3LjUgMCAzMC4yIDEyLjcgMzAuNiAzMS41eiIvPjwvZz48cGF0aCBkPSJNMjYuNCAxODUuN3YtNi40SDYuOFYyMTdoMTkuNnYtNi4zSDE0LjF2LTEwSDI2di02LjVIMTR2LTguNnptMzMuMyAxNS41YzUtLjcgNy42LTUuNiA3LjgtMTAuNS0uMi04LTUuNC0xMS40LTEyLjgtMTEuNGgtMTBWMjE3SDUydi0xNWw5LjEgMTVoOS4xem0tNy43LTE2aC45YzQgLjIgNyAxIDYuOCA2IC4yIDQuNC0yLjcgNS42LTYuOCA1LjRoLTF6bTQxLTZoLTcuM3YzOGgxNy44di02LjRIOTN6bTQ4IDMwLjIgMy4xIDcuN2g3LjhsLTE0LjItMzguN2gtNS45bC0xNSAzOC43aDcuN2wzLjItNy43em0tMS45LTZIMTMwbDQuMS0xNHptMjYuNSAxMy43aDcuN3YtMjUuNWwyMC4xIDI2LjVoNS41di0zOC44SDE5MXYyNS41bC0yMC0yNi40aC01LjV6bTY1LjItMjB2NS45aDguMmMtLjEgNC44LTQgOC44LTguNiA4LjctNy4zLjEtMTAuOS03LTExLTEzLjMuMS02LjIgMy43LTEzLjUgMTEtMTMuNiAzLjggMCA3IDIuNyA4LjYgNS45bDYuNC0zLjJhMTYgMTYgMCAwIDAtMTUtOS4xYy0xMS4zLS4xLTE4LjYgOS4yLTE4LjcgMjAgLjEgMTAuNiA3LjEgMjAgMTguMiAyMC4xIDEyLS4xIDE3LjUtOS43IDE3LjMtMjAuNXYtMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC44NiA3Ljg5YTMuMyAzLjMgMCAwIDEgMy4zNC0zLjEyYzEuNzQgMCAyLjk5IDEuMjYgMy4wMyAzLjEyem0xMi4xIDExLjdxMS4yMS0xLjI4IDIuMTgtMy4wMmwtMy42MS0xLjgxYy0xLjI3IDIuMDYtMy4xMyAzLjk2LTUuNyAzLjk4LTMuNzQtLjAyLTUuMi0zLjIxLTUuMi03LjMzSDIyLjZhNyA3IDAgMCAwIDAtLjkgOS41IDkuNSAwIDAgMC0xLjc0LTYuMUgyNHYxNS4xOHptLTE3LjIgMGExMS4zIDExLjMgMCAwIDEtMi45NS03Ljk1YzAtMi44OC45LTUuMzUgMi40Ni03LjIzSDB2MTUuMTh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ErlangLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Erlang, brand colour #A90533. */
export function ErlangLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Erlang", style, ...props }: ErlangLogoProps) {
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

export default ErlangLogo;
