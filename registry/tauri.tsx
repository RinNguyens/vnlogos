// Tauri logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OSI+PHRpdGxlPnRhdXJpPC90aXRsZT48cGF0aCBmaWxsPSIjZmZjMTMxIiBkPSJNMTc4LjQ5NyAxMDQuOTNjMCAxNS4xNTUtMTIuMjg1IDI3LjQ0LTI3LjQ0IDI3LjQ0LTE1LjE1MyAwLTI3LjQzOC0xMi4yODUtMjcuNDM4LTI3LjQ0IDAtMTUuMTUzIDEyLjI4NS0yNy40MzggMjcuNDM5LTI3LjQzOHMyNy40MzkgMTIuMjg1IDI3LjQzOSAyNy40MzkiLz48Y2lyY2xlIGN4PSIxMDQuOTExIiBjeT0iMTgzLjUwNSIgcj0iMjcuNDM5IiBmaWxsPSIjMjRjOGRiIiB0cmFuc2Zvcm09Im1hdHJpeCgtMSAwIDAgLTEgMjA5LjgyMiAzNjcuMDEpIi8+PHBhdGggZmlsbD0iI2ZmYzEzMSIgZD0iTTIwNy45MyAxOTIuODZhMTA0LjggMTA0LjggMCAwIDEtMzYuMTY4IDE0LjcxNyA3My42IDczLjYgMCAwIDAgMy42MTctMzMuMTc2YzI5Ljk1My0xMC40NzIgNDkuODItMzguOTY0IDQ5LjI5Mi03MC42OS0uNTMtMzEuNzI3LTIxLjMzNi01OS41NDItNTEuNjIyLTY5LjAwOC0zMC4yODYtOS40NjctNjMuMjMgMS41NDYtODEuNzMzIDI3LjMyNGExMjIuMiAxMjIuMiAwIDAgMC00MC4xNiAxMS43MjNDNjQuODYgMjkuNTM2IDEwNS45NTYtLjQ0NSAxNTIuMjQ0LjAwNXM4Ni43OTQgMzEuMjI0IDk5LjYzNiA3NS42OTctNS4wMjYgOTIuMTAzLTQzLjk1IDExNy4xNTdNNTIuNDA0IDkyLjgzMmwyNS42OTMgMy4xMThhNzMuNiA3My42IDAgMCAxIDMuMjQzLTE0LjU5MyAxMDQuOCAxMDQuOCAwIDAgMC0yOC45MzYgMTEuNDc1Ii8+PHBhdGggZmlsbD0iIzI0YzhkYiIgZD0iTTQ3LjkxMyA5NS41NzdhMTA0LjggMTA0LjggMCAwIDEgMzYuNDE5LTE0Ljg0MiA3My40NiA3My40NiAwIDAgMC00LjExNiAzMy4zYy0yOS44NDcgMTAuNjE5LTQ5LjU0OSAzOS4xNDgtNDguOTA2IDcwLjgyMi42NDIgMzEuNjczIDIxLjQ4NCA1OS4zOCA1MS43MzggNjguNzhzNjMuMTI3LTEuNjIgODEuNjA0LTI3LjM1MmExMjIuMiAxMjIuMiAwIDAgMCA0MC4xNi0xMS42Yy0xMy43MzYgNDQuMTY5LTU0LjgxMiA3NC4xLTEwMS4wNjQgNzMuNjQ1LTQ2LjI1Mi0uNDUzLTg2LjczMy0zMS4xODQtOTkuNjAyLTc1LjYxMnM0LjkyLTkyLjAzNyA0My43NjgtMTE3LjE0MW0xNTUuNTI4IDEwMC4wMjYtLjUuMjV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OSI+PHRpdGxlPnRhdXJpPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNzguNDk3IDEwNC45M2MwIDE1LjE1NS0xMi4yODUgMjcuNDQtMjcuNDQgMjcuNDQtMTUuMTUzIDAtMjcuNDM4LTEyLjI4NS0yNy40MzgtMjcuNDQgMC0xNS4xNTMgMTIuMjg1LTI3LjQzOCAyNy40MzktMjcuNDM4czI3LjQzOSAxMi4yODUgMjcuNDM5IDI3LjQzOSIvPjxjaXJjbGUgY3g9IjEwNC45MTEiIGN5PSIxODMuNTA1IiByPSIyNy40MzkiIGZpbGw9ImN1cnJlbnRDb2xvciIgdHJhbnNmb3JtPSJtYXRyaXgoLTEgMCAwIC0xIDIwOS44MjIgMzY3LjAxKSIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIwNy45MyAxOTIuODZhMTA0LjggMTA0LjggMCAwIDEtMzYuMTY4IDE0LjcxNyA3My42IDczLjYgMCAwIDAgMy42MTctMzMuMTc2YzI5Ljk1My0xMC40NzIgNDkuODItMzguOTY0IDQ5LjI5Mi03MC42OS0uNTMtMzEuNzI3LTIxLjMzNi01OS41NDItNTEuNjIyLTY5LjAwOC0zMC4yODYtOS40NjctNjMuMjMgMS41NDYtODEuNzMzIDI3LjMyNGExMjIuMiAxMjIuMiAwIDAgMC00MC4xNiAxMS43MjNDNjQuODYgMjkuNTM2IDEwNS45NTYtLjQ0NSAxNTIuMjQ0LjAwNXM4Ni43OTQgMzEuMjI0IDk5LjYzNiA3NS42OTctNS4wMjYgOTIuMTAzLTQzLjk1IDExNy4xNTdNNTIuNDA0IDkyLjgzMmwyNS42OTMgMy4xMThhNzMuNiA3My42IDAgMCAxIDMuMjQzLTE0LjU5MyAxMDQuOCAxMDQuOCAwIDAgMC0yOC45MzYgMTEuNDc1Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNDcuOTEzIDk1LjU3N2ExMDQuOCAxMDQuOCAwIDAgMSAzNi40MTktMTQuODQyIDczLjQ2IDczLjQ2IDAgMCAwLTQuMTE2IDMzLjNjLTI5Ljg0NyAxMC42MTktNDkuNTQ5IDM5LjE0OC00OC45MDYgNzAuODIyLjY0MiAzMS42NzMgMjEuNDg0IDU5LjM4IDUxLjczOCA2OC43OHM2My4xMjctMS42MiA4MS42MDQtMjcuMzUyYTEyMi4yIDEyMi4yIDAgMCAwIDQwLjE2LTExLjZjLTEzLjczNiA0NC4xNjktNTQuODEyIDc0LjEtMTAxLjA2NCA3My42NDUtNDYuMjUyLS40NTMtODYuNzMzLTMxLjE4NC05OS42MDItNzUuNjEyczQuOTItOTIuMDM3IDQzLjc2OC0xMTcuMTQxbTE1NS41MjggMTAwLjAyNi0uNS4yNXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type TauriLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Tauri, brand colour #FFC131. */
export function TauriLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Tauri", style, ...props }: TauriLogoProps) {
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

export default TauriLogo;
