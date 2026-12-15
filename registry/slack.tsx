// Slack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2UwMWU1YSIgZD0iTTUzLjg0IDE2MS4zMmMwIDE0LjgzLTExLjk5IDI2LjgyLTI2LjgyIDI2LjgyUy4yIDE3Ni4xNS4yIDE2MS4zMmEyNi44IDI2LjggMCAwIDEgMjYuODItMjYuODJoMjYuODJ6bTEzLjQxIDBjMC0xNC44MyAxMS45OS0yNi44MiAyNi44Mi0yNi44MnMyNi44MiAxMS45OSAyNi44MiAyNi44MnY2Ny4wNWEyNi44IDI2LjggMCAwIDEtMjYuODIgMjYuODIgMjYuOCAyNi44IDAgMCAxLTI2LjgyLTI2LjgyeiIvPjxwYXRoIGZpbGw9IiMzNmM1ZjAiIGQ9Ik05NC4wNyA1My42NGMtMTQuODMgMC0yNi44Mi0xMS45OS0yNi44Mi0yNi44MlM3OS4yNCAwIDk0LjA3IDBzMjYuODIgMTEuOTkgMjYuODIgMjYuODJ2MjYuODJ6bTAgMTMuNjFjMTQuODMgMCAyNi44MiAxMS45OSAyNi44MiAyNi44MnMtMTEuOTkgMjYuODItMjYuODIgMjYuODJIMjYuODJBMjYuOCAyNi44IDAgMCAxIDAgOTQuMDdhMjYuOCAyNi44IDAgMCAxIDI2LjgyLTI2LjgyeiIvPjxwYXRoIGZpbGw9IiMyZWI2N2QiIGQ9Ik0yMDEuNTUgOTQuMDdjMC0xNC44MyAxMS45OS0yNi44MiAyNi44Mi0yNi44MnMyNi44MiAxMS45OSAyNi44MiAyNi44Mi0xMS45OSAyNi44Mi0yNi44MiAyNi44MmgtMjYuODJ6bS0xMy40MSAwYTI2LjggMjYuOCAwIDAgMS0yNi44MiAyNi44MiAyNi44IDI2LjggMCAwIDEtMjYuODItMjYuODJWMjYuODJjMC0xNC44MyAxMi0yNi44MiAyNi44Mi0yNi44MnMyNi44MiAxMS45OSAyNi44MiAyNi44MnoiLz48cGF0aCBmaWxsPSIjZWNiMjJlIiBkPSJNMTYxLjMyIDIwMS41NWMxNC44MyAwIDI2LjgyIDExLjk5IDI2LjgyIDI2Ljgycy0xMS45OSAyNi44Mi0yNi44MiAyNi44MmEyNi44IDI2LjggMCAwIDEtMjYuODItMjYuODJ2LTI2Ljgyem0wLTEzLjQxYTI2LjggMjYuOCAwIDAgMS0yNi44Mi0yNi44MiAyNi44IDI2LjggMCAwIDEgMjYuODItMjYuODJoNjcuMjVjMTQuODMgMCAyNi44MiAxMS45OSAyNi44MiAyNi44MnMtMTEuOTkgMjYuODItMjYuODIgMjYuODJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNTMuOCAxNjEuM0EyNi44IDI2LjggMCAxIDEgMjcgMTM0LjVoMjYuOHptMTMuNSAwYTI2LjggMjYuOCAwIDEgMSA1My42IDB2NjdhMjYuOCAyNi44IDAgMSAxLTUzLjYgMHpNOTQgNTMuNmEyNi44IDI2LjggMCAxIDEgMjYuOC0yNi44djI2Ljh6bTAgMTMuN2EyNi44IDI2LjggMCAxIDEgMCA1My42SDI2LjhhMjYuOCAyNi44IDAgMSAxIDAtNTMuNnpNMjAxLjYgOTRhMjYuOCAyNi44IDAgMSAxIDI2LjggMjYuOGgtMjYuOHpNMTg4IDk0YTI2LjggMjYuOCAwIDEgMS01My42IDBWMjYuOGEyNi44IDI2LjggMCAxIDEgNTMuNiAwem0tMjYuOCAxMDcuNWEyNi44IDI2LjggMCAxIDEtMjYuOCAyNi44di0yNi44em0wLTEzLjVhMjYuOCAyNi44IDAgMSAxIDAtNTMuNmg2Ny4zYTI2LjggMjYuOCAwIDEgMSAwIDUzLjZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
