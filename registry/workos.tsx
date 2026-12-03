// WorkOS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPldvcmtPUzwvdGl0bGU+PHBhdGggZmlsbD0iIzYzNjNmMSIgZD0iTTE0OS4wNzggMGE0NC4yIDQ0LjIgMCAwIDAtMTIuMTM3IDEyLjk1bC0uNTc1Ljk2My0xMC44NDQgMTguNzY2LTQ1LjE0IDc4LjI1NiA0Mi43NTUgNzMuOS0xMC44MzQgMTguNzc2Yy04LjY5MiAxNS4xMDYtMjYuODY3IDIxLjkzOC00My4zNTcgMTYuMjk4LTguNDEtMi44MDYtMTUuMjI5LTguOTY0LTE5LjgzMy0xNi41MzZsLS40NjgtLjc4OC00NC44OTItNzcuNzM3QzEuMjc2IDEyMC42NiAwIDExNS43OTggMCAxMTAuOTM1YTI3LjQ0IDI3LjQ0IDAgMCAxIDMuMzA1LTEzLjEwN2wuNDQ4LS43OTcgNDYuMTY4LTc5Ljk2NkM1NS44NDQgNi43MiA2Ni43NTcuMjg1IDc4LjY1My4wMWwuNzk1LS4wMXptMTQuMzI5IDEuOTZjMTYuMjM1LTUuNDcgMzQuMDUzIDEuMDUgNDIuOTQ2IDE1LjYxbC40MS42ODggNDUuNDg0IDc4Ljc2M2MyLjQ3NyA0LjE3OSAzLjc1MyA5LjA1IDMuNzUzIDEzLjkxNCAwIDQuNTU4LTEuMTIxIDkuMTE3LTMuMzAzIDEzLjExMmwtLjQ1Ljc5MS00Ni4xNjggNzkuOTY2Yy01LjkyMyAxMC4zNDUtMTYuODM2IDE2Ljc4MS0yOC43MzIgMTcuMDU2bC0uNzk1LjAwOWgtNjkuNjNjNC44MDItMy40NCA4LjkyOS03Ljc4MyAxMi4wOTItMTIuODgzbC42Mi0xLjAzIDEwLjg0NC0xOC43NzYgNDUuMTQtNzguMjQ1LTQyLjc1NS03My45OTQgMTAuMjQzLTE3LjY1N2M0LjYwMy03Ljk0IDExLjYxLTE0LjQyMSAyMC4zLTE3LjMyNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPldvcmtPUzwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTQ5LjA3OCAwYTQ0LjIgNDQuMiAwIDAgMC0xMi4xMzcgMTIuOTVsLS41NzUuOTYzLTEwLjg0NCAxOC43NjYtNDUuMTQgNzguMjU2IDQyLjc1NSA3My45LTEwLjgzNCAxOC43NzZjLTguNjkyIDE1LjEwNi0yNi44NjcgMjEuOTM4LTQzLjM1NyAxNi4yOTgtOC40MS0yLjgwNi0xNS4yMjktOC45NjQtMTkuODMzLTE2LjUzNmwtLjQ2OC0uNzg4LTQ0Ljg5Mi03Ny43MzdDMS4yNzYgMTIwLjY2IDAgMTE1Ljc5OCAwIDExMC45MzVhMjcuNDQgMjcuNDQgMCAwIDEgMy4zMDUtMTMuMTA3bC40NDgtLjc5NyA0Ni4xNjgtNzkuOTY2QzU1Ljg0NCA2LjcyIDY2Ljc1Ny4yODUgNzguNjUzLjAxbC43OTUtLjAxem0xNC4zMjkgMS45NmMxNi4yMzUtNS40NyAzNC4wNTMgMS4wNSA0Mi45NDYgMTUuNjFsLjQxLjY4OCA0NS40ODQgNzguNzYzYzIuNDc3IDQuMTc5IDMuNzUzIDkuMDUgMy43NTMgMTMuOTE0IDAgNC41NTgtMS4xMjEgOS4xMTctMy4zMDMgMTMuMTEybC0uNDUuNzkxLTQ2LjE2OCA3OS45NjZjLTUuOTIzIDEwLjM0NS0xNi44MzYgMTYuNzgxLTI4LjczMiAxNy4wNTZsLS43OTUuMDA5aC02OS42M2M0LjgwMi0zLjQ0IDguOTI5LTcuNzgzIDEyLjA5Mi0xMi44ODNsLjYyLTEuMDMgMTAuODQ0LTE4Ljc3NiA0NS4xNC03OC4yNDUtNDIuNzU1LTczLjk5NCAxMC4yNDMtMTcuNjU3YzQuNjAzLTcuOTQgMTEuNjEtMTQuNDIxIDIwLjMtMTcuMzI0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WorkosLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WorkOS, brand colour #6363F1. */
export function WorkosLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WorkOS", style, ...props }: WorkosLogoProps) {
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

export default WorkosLogo;
