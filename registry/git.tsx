// Git logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2RlNGMzNiIgZD0iTTI1MS4xNzIgMTE2LjU5NCAxMzkuNCA0LjgyOGMtNi40MzMtNi40MzctMTYuODczLTYuNDM3LTIzLjMxNCAwbC0yMy4yMSAyMy4yMSAyOS40NDMgMjkuNDQzYzYuODQyLTIuMzEyIDE0LjY4OC0uNzYxIDIwLjE0MiA0LjY5MyA1LjQ4IDUuNDg5IDcuMDIgMTMuNDAyIDQuNjUyIDIwLjI2NmwyOC4zNzUgMjguMzc2YzYuODY1LTIuMzY1IDE0Ljc4Ni0uODM1IDIwLjI2OSA0LjY1NyA3LjY2MyA3LjY2IDcuNjYzIDIwLjA3NSAwIDI3Ljc0LTcuNjY1IDcuNjY2LTIwLjA4IDcuNjY2LTI3Ljc0OSAwLTUuNzY0LTUuNzctNy4xODgtMTQuMjM1LTQuMjctMjEuMzM2bC0yNi40NjItMjYuNDYyLS4wMDMgNjkuNjM3YTE5LjggMTkuOCAwIDAgMSA1LjE4OCAzLjcxYzcuNjYzIDcuNjYgNy42NjMgMjAuMDc2IDAgMjcuNzQ3LTcuNjY1IDcuNjYyLTIwLjA4NiA3LjY2Mi0yNy43NCAwLTcuNjYzLTcuNjcxLTcuNjYzLTIwLjA4NiAwLTI3Ljc0NmExOS43IDE5LjcgMCAwIDEgNi40MjEtNC4yODFWOTQuMTk2YTE5LjQgMTkuNCAwIDAgMS02LjQyMS00LjI4MWMtNS44MDYtNS43OTgtNy4yMDItMTQuMzE3LTQuMjI3LTIxLjQ0Nkw4MS40NyAzOS40NDIgNC44MyAxMTYuMDc3Yy02LjQ0IDYuNDQzLTYuNDQgMTYuODg0IDAgMjMuMzIybDExMS43NzQgMTExLjc2OGM2LjQzNSA2LjQzOCAxNi44NzMgNi40MzggMjMuMzE2IDBsMTExLjI1MS0xMTEuMjQ5YzYuNDM4LTYuNDQgNi40MzgtMTYuODg3IDAtMjMuMzI0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjUxLjE3MiAxMTYuNTk0IDEzOS40IDQuODI4Yy02LjQzMy02LjQzNy0xNi44NzMtNi40MzctMjMuMzE0IDBsLTIzLjIxIDIzLjIxIDI5LjQ0MyAyOS40NDNjNi44NDItMi4zMTIgMTQuNjg4LS43NjEgMjAuMTQyIDQuNjkzIDUuNDggNS40ODkgNy4wMiAxMy40MDIgNC42NTIgMjAuMjY2bDI4LjM3NSAyOC4zNzZjNi44NjUtMi4zNjUgMTQuNzg2LS44MzUgMjAuMjY5IDQuNjU3IDcuNjYzIDcuNjYgNy42NjMgMjAuMDc1IDAgMjcuNzQtNy42NjUgNy42NjYtMjAuMDggNy42NjYtMjcuNzQ5IDAtNS43NjQtNS43Ny03LjE4OC0xNC4yMzUtNC4yNy0yMS4zMzZsLTI2LjQ2Mi0yNi40NjItLjAwMyA2OS42MzdhMTkuOCAxOS44IDAgMCAxIDUuMTg4IDMuNzFjNy42NjMgNy42NiA3LjY2MyAyMC4wNzYgMCAyNy43NDctNy42NjUgNy42NjItMjAuMDg2IDcuNjYyLTI3Ljc0IDAtNy42NjMtNy42NzEtNy42NjMtMjAuMDg2IDAtMjcuNzQ2YTE5LjcgMTkuNyAwIDAgMSA2LjQyMS00LjI4MVY5NC4xOTZhMTkuNCAxOS40IDAgMCAxLTYuNDIxLTQuMjgxYy01LjgwNi01Ljc5OC03LjIwMi0xNC4zMTctNC4yMjctMjEuNDQ2TDgxLjQ3IDM5LjQ0MiA0LjgzIDExNi4wNzdjLTYuNDQgNi40NDMtNi40NCAxNi44ODQgMCAyMy4zMjJsMTExLjc3NCAxMTEuNzY4YzYuNDM1IDYuNDM4IDE2Ljg3MyA2LjQzOCAyMy4zMTYgMGwxMTEuMjUxLTExMS4yNDljNi40MzgtNi40NCA2LjQzOC0xNi44ODcgMC0yMy4zMjQiLz48L3N2Zz4K\") center / contain no-repeat";

export type GitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Git, brand colour #DE4C36. */
export function GitLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Git", style, ...props }: GitLogoProps) {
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

export default GitLogo;
