// Tauri logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OSI+PHRpdGxlPnRhdXJpPC90aXRsZT48cGF0aCBmaWxsPSIjZmZjMTMxIiBkPSJNMTc4LjUgMTA0LjkzYTI3LjQ0IDI3LjQ0IDAgMSAxLTU0Ljg4IDAgMjcuNDQgMjcuNDQgMCAwIDEgNTQuODggMCIvPjxjaXJjbGUgY3g9IjEwNC45MSIgY3k9IjE4My41IiByPSIyNy40NCIgZmlsbD0iIzI0YzhkYiIgdHJhbnNmb3JtPSJtYXRyaXgoLTEgMCAwIC0xIDIwOS44MiAzNjcuMDEpIi8+PHBhdGggZmlsbD0iI2ZmYzEzMSIgZD0iTTIwNy45MyAxOTIuODZhMTA1IDEwNSAwIDAgMS0zNi4xNyAxNC43MiA3My42IDczLjYgMCAwIDAgMy42Mi0zMy4xOEE3My41OSA3My41OSAwIDEgMCA5MS4zMiA2Mi4wM2ExMjIgMTIyIDAgMCAwLTQwLjE2IDExLjcyIDEwNC43NyAxMDQuNzcgMCAxIDEgMTU2Ljc3IDExOS4xTTUyLjQgOTIuODRsMjUuNyAzLjEyYTc0IDc0IDAgMCAxIDMuMjQtMTQuNkExMDUgMTA1IDAgMCAwIDUyLjQgOTIuODQiLz48cGF0aCBmaWxsPSIjMjRjOGRiIiBkPSJNNDcuOTEgOTUuNThhMTA1IDEwNSAwIDAgMSAzNi40Mi0xNC44NCA3My41IDczLjUgMCAwIDAtNC4xMSAzMy4zIDczLjU5IDczLjU5IDAgMSAwIDg0LjQzIDExMi4yNCAxMjIgMTIyIDAgMCAwIDQwLjE2LTExLjYgMTA0Ljc2IDEwNC43NiAwIDEgMS0xNTYuOS0xMTkuMU0yMDMuNDQgMTk1LjZsLS41LjI1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OSI+PHRpdGxlPnRhdXJpPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNzguNSAxMDQuOTNhMjcuNDQgMjcuNDQgMCAxIDEtNTQuODggMCAyNy40NCAyNy40NCAwIDAgMSA1NC44OCAwIi8+PGNpcmNsZSBjeD0iMTA0LjkxIiBjeT0iMTgzLjUiIHI9IjI3LjQ0IiBmaWxsPSJjdXJyZW50Q29sb3IiIHRyYW5zZm9ybT0ibWF0cml4KC0xIDAgMCAtMSAyMDkuODIgMzY3LjAxKSIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIwNy45MyAxOTIuODZhMTA1IDEwNSAwIDAgMS0zNi4xNyAxNC43MiA3My42IDczLjYgMCAwIDAgMy42Mi0zMy4xOEE3My41OSA3My41OSAwIDEgMCA5MS4zMiA2Mi4wM2ExMjIgMTIyIDAgMCAwLTQwLjE2IDExLjcyIDEwNC43NyAxMDQuNzcgMCAxIDEgMTU2Ljc3IDExOS4xTTUyLjQgOTIuODRsMjUuNyAzLjEyYTc0IDc0IDAgMCAxIDMuMjQtMTQuNkExMDUgMTA1IDAgMCAwIDUyLjQgOTIuODQiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik00Ny45MSA5NS41OGExMDUgMTA1IDAgMCAxIDM2LjQyLTE0Ljg0IDczLjUgNzMuNSAwIDAgMC00LjExIDMzLjMgNzMuNTkgNzMuNTkgMCAxIDAgODQuNDMgMTEyLjI0IDEyMiAxMjIgMCAwIDAgNDAuMTYtMTEuNiAxMDQuNzYgMTA0Ljc2IDAgMSAxLTE1Ni45LTExOS4xTTIwMy40NCAxOTUuNmwtLjUuMjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
