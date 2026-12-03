// Dialogflow logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgdmlld0JveD0iMCAwIDI1NiAzMjYiPjxkZWZzPjxwYXRoIGlkPSJkaWFsb2dmbG93LWEiIGQ9Ik0yNDQuODI4IDY0LjQyOSAxMzkuMDUxIDMuMzg5YTIyLjEzIDIyLjEzIDAgMCAwLTIyLjE4OCAwTDExLjA2NyA2NC40MjhBMjIuMjYgMjIuMjYgMCAwIDAgMCA4My42NjZ2MTIyLjE3MWEyMi4xOSAyMi4xOSAwIDAgMCAxMS4wNjcgMTkuMTg0bDUyLjkyNSAzMC41OTJ2NjIuMzcyYTYuNjU4IDYuNjU4IDAgMCAwIDkuOTg3IDUuNzRsMTcwLjk1Ny05OC42NWEyMi4xMyAyMi4xMyAwIDAgMCAxMS4wNjgtMTkuMTg0VjgzLjY0OGEyMi4zMSAyMi4zMSAwIDAgMC0xMS4xNzYtMTkuMjE5Ii8+PC9kZWZzPjxtYXNrIGlkPSJkaWFsb2dmbG93LWIiIGZpbGw9IiNmZmYiPjx1c2UgeGxpbms6aHJlZj0iI2RpYWxvZ2Zsb3ctYSIvPjwvbWFzaz48cGF0aCBmaWxsPSIjZWY2YzAwIiBkPSJtMjU1Ljg5NiA3MC44NzEtMTI3LjkxMiA3My44NzJMMCA3MC44N3YxNDcuNzQzbDYzLjk5MiAzNi45MDl2NzMuODlsMTkxLjkwNC0xMTAuNzk5eiIgbWFzaz0idXJsKCNkaWFsb2dmbG93LWIpIi8+PHBhdGggZmlsbD0iI2ZmOTgwMCIgZD0iTTEyNy45ODQgMTQ0Ljc0MyAwIDcwLjg3IDEyNy45ODQtM2wxMjcuOTEyIDczLjg3MXoiIG1hc2s9InVybCgjZGlhbG9nZmxvdy1iKSIvPjxwYXRoIGZpbGw9IiNmZjk4MDAiIGQ9Ik0xMjUuNzE2IDE0Mi40OTMuODEgNzAuMzg2IDAgNzAuODdsMTI3Ljk4NCA3My44NzJMMjU1Ljg5NiA3MC44N2wtMy4wMDYtMS43ODF6IiBtYXNrPSJ1cmwoI2RpYWxvZ2Zsb3ctYikiLz48cGF0aCBmaWxsPSIjZmY5ODAwIiBkPSJNMTI3Ljk4NCAxNDUuNjZ2LS45MTdMLjgxIDcxLjMwMyAwIDcxLjc5eiIgbWFzaz0idXJsKCNkaWFsb2dmbG93LWIpIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgdmlld0JveD0iMCAwIDI1NiAzMjYiPjxkZWZzPjxwYXRoIGlkPSJkaWFsb2dmbG93LWEiIGQ9Ik0yNDQuODI4IDY0LjQyOSAxMzkuMDUxIDMuMzg5YTIyLjEzIDIyLjEzIDAgMCAwLTIyLjE4OCAwTDExLjA2NyA2NC40MjhBMjIuMjYgMjIuMjYgMCAwIDAgMCA4My42NjZ2MTIyLjE3MWEyMi4xOSAyMi4xOSAwIDAgMCAxMS4wNjcgMTkuMTg0bDUyLjkyNSAzMC41OTJ2NjIuMzcyYTYuNjU4IDYuNjU4IDAgMCAwIDkuOTg3IDUuNzRsMTcwLjk1Ny05OC42NWEyMi4xMyAyMi4xMyAwIDAgMCAxMS4wNjgtMTkuMTg0VjgzLjY0OGEyMi4zMSAyMi4zMSAwIDAgMC0xMS4xNzYtMTkuMjE5Ii8+PC9kZWZzPjxtYXNrIGlkPSJkaWFsb2dmbG93LWIiIGZpbGw9IiNmZmYiPjx1c2UgeGxpbms6aHJlZj0iI2RpYWxvZ2Zsb3ctYSIvPjwvbWFzaz48cGF0aCBmaWxsPSIjZWY2YzAwIiBkPSJtMjU1Ljg5NiA3MC44NzEtMTI3LjkxMiA3My44NzJMMCA3MC44N3YxNDcuNzQzbDYzLjk5MiAzNi45MDl2NzMuODlsMTkxLjkwNC0xMTAuNzk5eiIgbWFzaz0idXJsKCNkaWFsb2dmbG93LWIpIi8+PHBhdGggZmlsbD0iI2ZmOTgwMCIgZD0iTTEyNy45ODQgMTQ0Ljc0MyAwIDcwLjg3IDEyNy45ODQtM2wxMjcuOTEyIDczLjg3MXoiIG1hc2s9InVybCgjZGlhbG9nZmxvdy1iKSIvPjxwYXRoIGZpbGw9IiNmZjk4MDAiIGQ9Ik0xMjUuNzE2IDE0Mi40OTMuODEgNzAuMzg2IDAgNzAuODdsMTI3Ljk4NCA3My44NzJMMjU1Ljg5NiA3MC44N2wtMy4wMDYtMS43ODF6IiBtYXNrPSJ1cmwoI2RpYWxvZ2Zsb3ctYikiLz48cGF0aCBmaWxsPSIjZmY5ODAwIiBkPSJNMTI3Ljk4NCAxNDUuNjZ2LS45MTdMLjgxIDcxLjMwMyAwIDcxLjc5eiIgbWFzaz0idXJsKCNkaWFsb2dmbG93LWIpIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTk2IDBhMS42NCAxLjY0IDAgMCAwLS44Mi4yMkwzLjM0NCA0Ljc0YTEuNjUgMS42NSAwIDAgMC0uNTM1LjQ5OGw5LjEzNiA1LjI4IDkuMjEzLTUuMzJhMS42NSAxLjY1IDAgMCAwLS41MS0uNDU4TDEyLjgxOC4yMmExLjY0IDEuNjQgMCAwIDAtLjgyMi0uMjJtOS4zMzYgNS41LTkuMzg3IDUuNDIyLTkuMy01LjM3M2ExLjcgMS43IDAgMCAwLS4xMi42MTV2OS4wNDNhMS42NCAxLjY0IDAgMCAwIC44MTkgMS40MmwzLjkxOCAyLjI2NnY0LjYxN2EuNDkzLjQ5MyAwIDAgMCAuNzQuNDI0bDEyLjY1NC03LjMwM2ExLjY0IDEuNjQgMCAwIDAgLjgxOS0xLjQyVjYuMTYyYTEuNjUgMS42NSAwIDAgMC0uMTQzLS42NjIiLz48L3N2Zz4K\") center / contain no-repeat";

export type DialogflowLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dialogflow, brand colour #FF9800. */
export function DialogflowLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dialogflow", style, ...props }: DialogflowLogoProps) {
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

export default DialogflowLogo;
