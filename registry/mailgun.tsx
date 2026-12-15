// Mailgun logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MSI+PHRpdGxlPk1haWxndW48L3RpdGxlPjxwYXRoIGZpbGw9IiNmMDZiNjYiIGQ9Ik0xMjYuMTQzLjA0OEMxOTcuNjg1LjA0OCAyNTYgNTguMzYzIDI1NiAxMzAuMDI1YTQyLjA4MyA0Mi4wODMgMCAwIDEtNjMuOTY3IDM1LjcxbC0uNi0uMzYtLjI0MS42MDFjLTE4LjEwOCAzMi44MjUtNTcuODAzIDQ3LjA1OS05Mi42NDMgMzMuMjItMzQuODQtMTMuODM3LTUzLjk1MS01MS40MjgtNDQuNjAyLTg3LjczMSA5LjM0OS0zNi4zMDQgNDQuMjQtNTkuOTg4IDgxLjQzLTU1LjI3NnM2NS4wNzMgMzYuMzQ4IDY1LjA3MyA3My44MzZhMTMuNzA3IDEzLjcwNyAwIDAgMCAyNy4yOTQgMGMwLTU2LjEzMi00NS40NjktMTAxLjY1NS0xMDEuNjAxLTEwMS43MjEtNDcuMDgzLS4wODUtODguMDcgMzIuMTUyLTk5LjA4MyA3Ny45My0xMS4wMTIgNDUuNzc2IDEwLjgzIDkzLjEyOCA1Mi44IDExNC40NjZzOTMuMDk4IDExLjA4NSAxMjMuNTk2LTI0Ljc4NGwyMS42NDMgMTguMjc2YTEyOS41IDEyOS41IDAgMCAxLTk4Ljk1NiA0NS45M0M1NS44NjQgMjU3Ljk4NiAwIDIwMC4zOTcgMCAxMzAuMDg2UzU1Ljg2NCAyLjE4NSAxMjYuMTQzLjA0OG0wIDgzLjkyNmE0Ni4xNzEgNDYuMTcxIDAgMSAwIC4xMiA5Mi4yMjNjMjQuNTUxLTEuMjg2IDQzLjc4OS0yMS41ODQgNDMuNzU3LTQ2LjE2OXMtMTkuMzIzLTQ0LjgzMi00My44NzctNDYuMDU0bTAgMjcuNDE0YzEwLjI5MyAwIDE4LjYzNyA4LjM0NCAxOC42MzcgMTguNjM3cy04LjM0NCAxOC42MzctMTguNjM3IDE4LjYzNy0xOC42MzctOC4zNDQtMTguNjM3LTE4LjYzNyA4LjM0NC0xOC42MzcgMTguNjM3LTE4LjYzNyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuODQgMGExMiAxMiAwIDAgMSAxMS45OCAxMiAzLjg4IDMuODggMCAwIDEtNS44NCAzLjMzbC0uMDYtLjA0LS4wNi0uMDMtLjAyLjA1YTYuODcgNi44NyAwIDEgMS02LjE1LTEwLjE4IDYuODcgNi44NyAwIDAgMSA3IDYuODYgMS4yNiAxLjI2IDAgMCAwIDIuNTIgMCA5LjM5IDkuMzkgMCAxIDAtMi4yNCA2LjA4bDIgMS43QTEyIDEyIDAgMCAxIDExLjg0IDI0IDEyIDEyIDAgMCAxIDEuOTkgNS42OCAxMiAxMiAwIDAgMSAxMS44NCAwbTAgNy43NWE0LjI2IDQuMjYgMCAwIDAtNCA2LjIgNC4zIDQuMyAwIDAgMCA0IDIuMyA0LjI2IDQuMjYgMCAwIDAgMy4zNi02LjU3IDQuMyA0LjMgMCAwIDAtMy4zNi0xLjkzbTAgMi41M2ExLjcyIDEuNzIgMCAwIDEgMS40OSAyLjU4IDEuNyAxLjcgMCAwIDEtMS41Ljg2IDEuNzIgMS43MiAwIDEgMSAwLTMuNDUiLz48L3N2Zz4K\") center / contain no-repeat";

export type MailgunLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mailgun, brand colour #F06B66. */
export function MailgunLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mailgun", style, ...props }: MailgunLogoProps) {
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

export default MailgunLogo;
