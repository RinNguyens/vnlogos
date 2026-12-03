// Slack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2UwMWU1YSIgZD0iTTUzLjg0MSAxNjEuMzJjMCAxNC44MzItMTEuOTg3IDI2LjgyLTI2LjgxOSAyNi44MlMuMjAzIDE3Ni4xNTIuMjAzIDE2MS4zMmMwLTE0LjgzMSAxMS45ODctMjYuODE4IDI2LjgyLTI2LjgxOEg1My44NHptMTMuNDEgMGMwLTE0LjgzMSAxMS45ODctMjYuODE4IDI2LjgxOS0yNi44MThzMjYuODE5IDExLjk4NyAyNi44MTkgMjYuODE5djY3LjA0N2MwIDE0LjgzMi0xMS45ODcgMjYuODItMjYuODIgMjYuODItMTQuODMgMC0yNi44MTgtMTEuOTg4LTI2LjgxOC0yNi44MnoiLz48cGF0aCBmaWxsPSIjMzZjNWYwIiBkPSJNOTQuMDcgNTMuNjM4Yy0xNC44MzIgMC0yNi44Mi0xMS45ODctMjYuODItMjYuODE5Uzc5LjIzOSAwIDk0LjA3IDBzMjYuODE5IDExLjk4NyAyNi44MTkgMjYuODE5djI2Ljgyem0wIDEzLjYxM2MxNC44MzIgMCAyNi44MTkgMTEuOTg3IDI2LjgxOSAyNi44MTlzLTExLjk4NyAyNi44MTktMjYuODIgMjYuODE5SDI2LjgyQzExLjk4NyAxMjAuODg5IDAgMTA4LjkwMiAwIDk0LjA2OWMwLTE0LjgzIDExLjk4Ny0yNi44MTggMjYuODE5LTI2LjgxOHoiLz48cGF0aCBmaWxsPSIjMmViNjdkIiBkPSJNMjAxLjU1IDk0LjA3YzAtMTQuODMyIDExLjk4Ny0yNi44MiAyNi44MTgtMjYuODJzMjYuODIgMTEuOTg4IDI2LjgyIDI2LjgyLTExLjk4OCAyNi44MTktMjYuODIgMjYuODE5SDIwMS41NXptLTEzLjQxIDBjMCAxNC44MzItMTEuOTg4IDI2LjgxOS0yNi44MiAyNi44MTktMTQuODMxIDAtMjYuODE4LTExLjk4Ny0yNi44MTgtMjYuODJWMjYuODJDMTM0LjUwMiAxMS45ODcgMTQ2LjQ4OSAwIDE2MS4zMiAwczI2LjgxOSAxMS45ODcgMjYuODE5IDI2LjgxOXoiLz48cGF0aCBmaWxsPSIjZWNiMjJlIiBkPSJNMTYxLjMyIDIwMS41NWMxNC44MzIgMCAyNi44MiAxMS45ODcgMjYuODIgMjYuODE4cy0xMS45ODggMjYuODItMjYuODIgMjYuODJjLTE0LjgzMSAwLTI2LjgxOC0xMS45ODgtMjYuODE4LTI2LjgyVjIwMS41NXptMC0xMy40MWMtMTQuODMxIDAtMjYuODE4LTExLjk4OC0yNi44MTgtMjYuODIgMC0xNC44MzEgMTEuOTg3LTI2LjgxOCAyNi44MTktMjYuODE4aDY3LjI1YzE0LjgzMiAwIDI2LjgyIDExLjk4NyAyNi44MiAyNi44MTlzLTExLjk4OCAyNi44MTktMjYuODIgMjYuODE5eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNTMuODQxIDE2MS4zMmMwIDE0LjgzMi0xMS45ODcgMjYuODItMjYuODE5IDI2LjgyUy4yMDMgMTc2LjE1Mi4yMDMgMTYxLjMyYzAtMTQuODMxIDExLjk4Ny0yNi44MTggMjYuODItMjYuODE4SDUzLjg0em0xMy40MSAwYzAtMTQuODMxIDExLjk4Ny0yNi44MTggMjYuODE5LTI2LjgxOHMyNi44MTkgMTEuOTg3IDI2LjgxOSAyNi44MTl2NjcuMDQ3YzAgMTQuODMyLTExLjk4NyAyNi44Mi0yNi44MiAyNi44Mi0xNC44MyAwLTI2LjgxOC0xMS45ODgtMjYuODE4LTI2LjgyeiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTk0LjA3IDUzLjYzOGMtMTQuODMyIDAtMjYuODItMTEuOTg3LTI2LjgyLTI2LjgxOVM3OS4yMzkgMCA5NC4wNyAwczI2LjgxOSAxMS45ODcgMjYuODE5IDI2LjgxOXYyNi44MnptMCAxMy42MTNjMTQuODMyIDAgMjYuODE5IDExLjk4NyAyNi44MTkgMjYuODE5cy0xMS45ODcgMjYuODE5LTI2LjgyIDI2LjgxOUgyNi44MkMxMS45ODcgMTIwLjg4OSAwIDEwOC45MDIgMCA5NC4wNjljMC0xNC44MyAxMS45ODctMjYuODE4IDI2LjgxOS0yNi44MTh6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjAxLjU1IDk0LjA3YzAtMTQuODMyIDExLjk4Ny0yNi44MiAyNi44MTgtMjYuODJzMjYuODIgMTEuOTg4IDI2LjgyIDI2LjgyLTExLjk4OCAyNi44MTktMjYuODIgMjYuODE5SDIwMS41NXptLTEzLjQxIDBjMCAxNC44MzItMTEuOTg4IDI2LjgxOS0yNi44MiAyNi44MTktMTQuODMxIDAtMjYuODE4LTExLjk4Ny0yNi44MTgtMjYuODJWMjYuODJDMTM0LjUwMiAxMS45ODcgMTQ2LjQ4OSAwIDE2MS4zMiAwczI2LjgxOSAxMS45ODcgMjYuODE5IDI2LjgxOXoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNjEuMzIgMjAxLjU1YzE0LjgzMiAwIDI2LjgyIDExLjk4NyAyNi44MiAyNi44MThzLTExLjk4OCAyNi44Mi0yNi44MiAyNi44MmMtMTQuODMxIDAtMjYuODE4LTExLjk4OC0yNi44MTgtMjYuODJWMjAxLjU1em0wLTEzLjQxYy0xNC44MzEgMC0yNi44MTgtMTEuOTg4LTI2LjgxOC0yNi44MiAwLTE0LjgzMSAxMS45ODctMjYuODE4IDI2LjgxOS0yNi44MThoNjcuMjVjMTQuODMyIDAgMjYuODIgMTEuOTg3IDI2LjgyIDI2LjgxOXMtMTEuOTg4IDI2LjgxOS0yNi44MiAyNi44MTl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SlackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Slack, brand colour #E01E5A. */
export function SlackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Slack", style, ...props }: SlackLogoProps) {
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

export default SlackLogo;
