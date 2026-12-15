// StyleX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNSI+PHRpdGxlPnN0eWxleDwvdGl0bGU+PHBhdGggZmlsbD0iIzViZDNmMyIgZD0iTTIwOC42IDE1OS4xYzEuNyA0IDkuMiAxOS41IDEwLjcgMjMuMy05LjMgMTUuNS0xMS41IDE5LjUtMzEgNDQtNzkuNiA4Mi40LTE0MSA5NS43LTE3OC41IDU3LjNxLTUuNS02LTkuOC0xNS4zIDEuMiAyLjEgMy4yIDQuN2wuNC42LjMuNC41LjYuNS42LjYuNy41LjcuNi43LjYuNy43LjcuNi43LjQuMy43LjguMy40LjcuNy40LjRjNDYuNCA0MiA5Mi44IDYgMTU1LjctNjMuN3ExNC4yLTE2LjYgNDItNTkuM20yNC4yLTEzM2MyOS40IDI1LjMgMjkuNCA2NC42IDcuNCAxMjAuNi0xLjctNC4xLTkuMi0yMC42LTExLTI0LjhDMjQ2LjUgNzQuMyAyNDcgNTEuNiAyMjIgMjljLTE0LjMtMTMtMjQuNi0xMy41LTQ0LTEwLjRsLTEuMy4yLS42LjEtMS4zLjMtMS4zLjItLjYuMS0xNS40IDNoLjRjMzAuNy0xMS4zIDU3LjEtMTIuMiA3NSAzLjUiLz48cGF0aCBmaWxsPSIjZDU3M2RlIiBkPSJNMjEzLjUgMTA3LjNjNDYuNiA4OCA0OS42IDEzNS42IDM0IDE2OS01LjUgMTItMTkuNSAyMC4yLTI1LjUgMjMuNC0xNSA4LjEtNDYuMyA0LTc0LjItNGwtNC4yLTEuOWMxNCA0LjUgNDQuNSAxMC40IDYxIDYgNTMuOS0xNC45IDQ3LjUtNzktNi44LTE3OS43Uzg0LjMtOC4zIDM3LjUgMTAuN2EzOSAzOSAwIDAgMC0xMS43IDcuNGwuMy0uNC43LS43LjQtLjQuNy0uN0E0NCA0NCAwIDAgMSA0NC4xIDQuN2M0Mi4zLTE0LjMgMTE1LS4xIDE2OS40IDEwMi42Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNSI+PHRpdGxlPnN0eWxleDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjA4LjYgMTU5LjFjMS43IDQgOS4yIDE5LjUgMTAuNyAyMy4zLTkuMyAxNS41LTExLjUgMTkuNS0zMSA0NC03OS42IDgyLjQtMTQxIDk1LjctMTc4LjUgNTcuM3EtNS41LTYtOS44LTE1LjMgMS4yIDIuMSAzLjIgNC43bC40LjYuMy40LjUuNi41LjYuNi43LjUuNy42LjcuNi43LjcuNy42LjcuNC4zLjcuOC4zLjQuNy43LjQuNGM0Ni40IDQyIDkyLjggNiAxNTUuNy02My43cTE0LjItMTYuNiA0Mi01OS4zbTI0LjItMTMzYzI5LjQgMjUuMyAyOS40IDY0LjYgNy40IDEyMC42LTEuNy00LjEtOS4yLTIwLjYtMTEtMjQuOEMyNDYuNSA3NC4zIDI0NyA1MS42IDIyMiAyOWMtMTQuMy0xMy0yNC42LTEzLjUtNDQtMTAuNGwtMS4zLjItLjYuMS0xLjMuMy0xLjMuMi0uNi4xLTE1LjQgM2guNGMzMC43LTExLjMgNTcuMS0xMi4yIDc1IDMuNSIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIxMy41IDEwNy4zYzQ2LjYgODggNDkuNiAxMzUuNiAzNCAxNjktNS41IDEyLTE5LjUgMjAuMi0yNS41IDIzLjQtMTUgOC4xLTQ2LjMgNC03NC4yLTRsLTQuMi0xLjljMTQgNC41IDQ0LjUgMTAuNCA2MSA2IDUzLjktMTQuOSA0Ny41LTc5LTYuOC0xNzkuN1M4NC4zLTguMyAzNy41IDEwLjdhMzkgMzkgMCAwIDAtMTEuNyA3LjRsLjMtLjQuNy0uNy40LS40LjctLjdBNDQgNDQgMCAwIDEgNDQuMSA0LjdjNDIuMy0xNC4zIDExNS0uMSAxNjkuNCAxMDIuNiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type StylexLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** StyleX, brand colour #5BD3F3. */
export function StylexLogo({ size = 48, variant = "icon", color = "currentColor", alt = "StyleX", style, ...props }: StylexLogoProps) {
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

export default StylexLogo;
