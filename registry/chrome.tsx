// Chrome logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkdvb2dsZSBDaHJvbWU8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMjguMDAzIDE5OS4yMTZjMzkuMzM1IDAgNzEuMjIxLTMxLjg4OCA3MS4yMjEtNzEuMjIzUzE2Ny4zMzggNTYuNzcgMTI4LjAwMyA1Ni43NyA1Ni43OCA4OC42NTggNTYuNzggMTI3Ljk5M3MzMS44ODcgNzEuMjIzIDcxLjIyMiA3MS4yMjMiLz48cGF0aCBmaWxsPSIjMjI5MzQyIiBkPSJNMzUuODkgOTIuOTk3UTI3LjkyIDc5LjE5MiAxNy4xNTQgNjQuMDJhMTI3Ljk4IDEyNy45OCAwIDAgMCAxMTAuODU3IDE5MS45ODFxMTcuNjcxLTI0Ljc4NSAyMy45OTYtMzUuNzQgMTIuMTQ4LTIxLjA0MiAzMS40MjMtNjAuMjUxdi0uMDE1YTYzLjk5MyA2My45OTMgMCAwIDEtMTEwLjg1Ny4wMTdRNDYuMzk1IDExMS4xOSAzNS44OSA5Mi45OTgiLz48cGF0aCBmaWxsPSIjZmJjMTE2IiBkPSJNMTI4LjAwOCAyNTUuOTk2QTEyNy45NyAxMjcuOTcgMCAwIDAgMjU2IDEyNy45OTcgMTI4IDEyOCAwIDAgMCAyMzguODM3IDY0cS0zNi4zNzItMy41ODUtNTMuNjg2LTMuNTg1LTE5LjYzMiAwLTU3LjE1MiAzLjU4NWwtLjAxNC4wMWE2My45OSA2My45OSAwIDAgMSA1NS40NDQgMzEuOTg3IDYzLjk5IDYzLjk5IDAgMCAxLS4wMDEgNjQuMDF6Ii8+PHBhdGggZmlsbD0iIzFhNzNlOCIgZD0iTTEyOC4wMDMgMTc4LjY3N2MyNy45ODQgMCA1MC42NjktMjIuNjg1IDUwLjY2OS01MC42N3MtMjIuNjg1LTUwLjY3LTUwLjY3LTUwLjY3Yy0yNy45ODMgMC01MC42NjkgMjIuNjg2LTUwLjY2OSA1MC42N3MyMi42ODYgNTAuNjcgNTAuNjcgNTAuNjciLz48cGF0aCBmaWxsPSIjZTMzYjJlIiBkPSJNMTI4LjAwMyA2NC4wMDRIMjM4Ljg0YTEyNy45NzMgMTI3Ljk3MyAwIDAgMC0yMjEuNjg1LjAxNWw1NS40MTkgOTUuOTkuMDE1LjAwOGE2My45OTMgNjMuOTkzIDAgMCAxIDU1LjQxNS05Ni4wMTR6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM4LjIxIDAgNC44MzEgMS43NTcgMi42MzIgNC41MDFsMy45NTMgNi44NDhBNS40NTQgNS40NTQgMCAwIDEgMTIgNi41NDVoMTAuNjkxQTEyIDEyIDAgMCAwIDEyIDBNMS45MzEgNS40N0ExMS45NCAxMS45NCAwIDAgMCAwIDEyYzAgNi4wMTIgNC40MiAxMC45OTEgMTAuMTg5IDExLjg2NGwzLjk1My02Ljg0N2E1LjQ1IDUuNDUgMCAwIDEtNi44NjUtMi4yOXptMTMuMzQyIDIuMTY2YTUuNDQ2IDUuNDQ2IDAgMCAxIDEuNDUgNy4wOWwuMDAyLjAwMWgtLjAwMmwtNS4zNDQgOS4yNTdxLjMwOS4wMTUuNjIxLjAxNmM2LjYyNyAwIDEyLTUuMzczIDEyLTEyIDAtMS41NC0uMjktMy4wMTEtLjgxOC00LjM2NHpNMTIgMTYuMzY0YTQuMzY0IDQuMzY0IDAgMSAxIDAtOC43MjggNC4zNjQgNC4zNjQgMCAwIDEgMCA4LjcyOCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ChromeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Chrome, brand colour #4285F4. */
export function ChromeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Chrome", style, ...props }: ChromeLogoProps) {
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

export default ChromeLogo;
