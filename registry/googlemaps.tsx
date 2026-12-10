// Google Maps logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2NyI+PHBhdGggZmlsbD0iIzM0YTg1MyIgZD0iTTcwLjU4NSAyNzEuODY1YTM3MSAzNzEgMCAwIDEgMjguOTExIDQyLjY0MmM3LjM3NCAxMy45ODIgMTAuNDQ4IDIzLjQ2MyAxNS44MzcgNDAuMzEgMy4zMDUgOS4zMDggNi4yOTIgMTIuMDg2IDEyLjcxNCAxMi4wODYgNi45OTggMCAxMC4xNzMtNC43MjYgMTIuNjI2LTEyLjAzNSA1LjA5NC0xNS45MSA5LjA5MS0yOC4wNTIgMTUuMzk3LTM5LjUyNSAxMi4zNzQtMjIuMTUgMjcuNzUtNDEuODMzIDQyLjg1OC02MC43NSA0LjA5LTUuMzU0IDMwLjUzNC0zNi41NDUgNDIuNDM5LTYxLjE1NiAwIDAgMTQuNjMyLTI3LjAzNSAxNC42MzItNjQuNzkyIDAtMzUuMzE4LTE0LjQzLTU5LjgxMy0xNC40My01OS44MTNsLTQxLjU0NSAxMS4xMjYtMjUuMjMgNjYuNDUxLTYuMjQyIDkuMTYzLTEuMjQ4IDEuNjYtMS42NiAyLjA3OC0yLjkxNCAzLjMxOS00LjE2NCA0LjE2My0yMi40NjcgMTguMzA0LTU2LjE3IDMyLjQzMnoiLz48cGF0aCBmaWxsPSIjZmJiYzA0IiBkPSJNMTIuNjEyIDE4OC44OTJjMTMuNzA5IDMxLjMxMyA0MC4xNDUgNTguODM5IDU4LjAzMSA4Mi45OTVsOTUuMDAxLTExMi41MzRzLTEzLjM4NCAxNy41MDQtMzcuNjYyIDE3LjUwNGMtMjcuMDQzIDAtNDguODktMjEuNTk1LTQ4Ljg5LTQ4LjgyNSAwLTE4LjY3MyAxMS4yMzQtMzEuNTAxIDExLjIzNC0zMS41MDFsLTY0LjQ4OSAxNy4yOHoiLz48cGF0aCBmaWxsPSIjNDI4NWY0IiBkPSJNMTY2LjcwNSA1Ljc4N2MzMS41NTIgMTAuMTczIDU4LjU1OCAzMS41MyA3NC44OTMgNjMuMDIzbC03NS45MjUgOTAuNDc4czExLjIzNC0xMy4wNiAxMS4yMzQtMzEuNjE3YzAtMjcuODY0LTIzLjQ2My00OC42OC00OC44MS00OC42OC0yMy45NjkgMC0zNy43MzUgMTcuNDc1LTM3LjczNSAxNy40NzV2LTU3eiIvPjxwYXRoIGZpbGw9IiMxYTczZTgiIGQ9Ik0zMC4wMTUgNDUuNzY1QzQ4Ljg2IDIzLjIxOCA4Mi4wMiAwIDEyNy43MzYgMGMyMi4xOCAwIDM4Ljg5IDUuODIzIDM4Ljg5IDUuODIzTDkwLjI5IDk2LjUxNkgzNi4yMDV6Ii8+PHBhdGggZmlsbD0iI2VhNDMzNSIgZD0iTTEyLjYxMiAxODguODkyUzAgMTY0LjE5NCAwIDEyOC40MTRjMC0zMy44MTcgMTMuMTQ2LTYzLjM3NyAzMC4wMTUtODIuNjQ5bDYwLjMxOCA1MC43NTl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuNTI3IDQuNzk5YzEuMjEyIDIuNjA4LjkzNyA1LjY3OC0uNDA1IDguMTczLTEuMTAxIDIuMDQ3LTIuNzQ0IDMuNzQtNC4wOTggNS42MTQtLjYxOS44NTgtMS4yNDQgMS43NS0xLjY2OSAyLjcyNy0uMTQxLjMyNS0uMjYzLjY1OC0uMzgzLjk5Mi0uMTIxLjMzMy0uMjI0LjY3My0uMzQgMS4wMDgtLjEwOS4zMTQtLjIzNi42ODQtLjYyNy42ODdoLS4wMDdjLS40NjYtLjAwMS0uNTc5LS41My0uNjk1LS44ODctLjI4NC0uODc0LS41ODEtMS43MTMtMS4wMTktMi41MjUtLjUxLS45NDQtMS4xNDUtMS44MTctMS43OS0yLjY3MXpNOC41NDUgNy43MDVsLTMuOTU5IDQuNzA3Yy43MjQgMS41NCAxLjgyMSAyLjg2MyAyLjg3MSA0LjE4cS4zNzEuNDY1LjczNy45MzZsNC45ODQtNS45MjUtLjAyOS4wMWMtMS43NDEuNjAxLTMuNjkxLS4yOTEtNC4zOTItMS45ODdhMy40IDMuNCAwIDAgMS0uMjA5LS43MTZjLS4wNjMtLjQzNy0uMDc3LS43NjEtLjAwNC0xLjE5OHpNNS40OTIgMy4xNDlsLS4wMDMuMDA0Yy0xLjk0NyAyLjQ2Ni0yLjI4MSA1Ljg4LTEuMTE3IDguNzdsNC43ODUtNS42ODktLjA1OC0uMDV6TTE0LjY2MS40MzZsLTMuODM4IDQuNTYzLjAyNy0uMDFjMS42LS41NTEgMy40MDMuMTUgNC4yMiAxLjYyNi4xNzYuMzE5LjMyMy42ODMuMzc3IDEuMDQ1LjA2OC40NDYuMDg1Ljc3My4wMTIgMS4yMmwtLjAwMy4wMTYgMy44MzYtNC41NjFBOC4zOCA4LjM4IDAgMCAwIDE0LjY3LjQzOXpNOS40NjYgNS44NjggMTQuMTYyLjI4NWwtLjA0Ny0uMDEyQTguMyA4LjMgMCAwIDAgMTEuOTg2IDBhOC40NCA4LjQ0IDAgMCAwLTYuMTY5IDIuNzY2bC0uMDE2LjAxOHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type GooglemapsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Maps, brand colour #4285F4. */
export function GooglemapsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Maps", style, ...props }: GooglemapsLogoProps) {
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

export default GooglemapsLogo;
