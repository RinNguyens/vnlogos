// Solana logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxMDEgODgiPjxwYXRoIGZpbGw9InVybCgjc29sYW5hLXBhaW50MCkiIGQ9Ik0xMDAuNDggNjkuMzggODMuODEgODYuOGE0IDQgMCAwIDEtMi44NCAxLjJIMS45NHEtLjU4IDAtMS4wNy0uM2ExLjg0IDEuODQgMCAwIDEtLjM1LTIuODZMMTcuMjEgNjcuNGE0IDQgMCAwIDEgMi44Mi0xLjJoNzkuMDNxLjU4IDAgMS4wNy4zLjQ3LjMyLjcxLjgzYTEuOCAxLjggMCAwIDEtLjM2IDIuMDRNODMuODEgMzQuM2E0IDQgMCAwIDAtMi44NC0xLjJIMS45NHEtLjU4IDAtMS4wNy4zMS0uNDguMzItLjcxLjgzYTEuOCAxLjggMCAwIDAgLjM2IDIuMDRMMTcuMjEgNTMuN2E0IDQgMCAwIDAgMi44MiAxLjJoNzkuMDNxLjU4IDAgMS4wNy0uMzEuNDctLjMyLjcxLS44M2ExLjggMS44IDAgMCAwLS4zNi0yLjA0ek0xLjk0IDIxLjhoNzkuMDNhNCA0IDAgMCAwIDIuODQtMS4ybDE2LjY3LTE3LjQzYTEuOSAxLjkgMCAwIDAgLjM2LTIuMDQgMiAyIDAgMCAwLS43MS0uODJROTkuNjQgMCA5OS4wNiAwSDIwLjAzYTQgNCAwIDAgMC0yLjgyIDEuMkwuNTIgMTguNjJhMS45IDEuOSAwIDAgMC0uMzYgMi4wM3EuMjMuNTIuNzIuODMuNDguMyAxLjA2LjMxIi8+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzb2xhbmEtcGFpbnQwIiB4MT0iOC41MyIgeDI9Ijg4Ljk5IiB5MT0iOTAuMSIgeTI9Ii0zLjAyIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIuMDgiIHN0b3AtY29sb3I9IiM5OTQ1ZmYiLz48c3RvcCBvZmZzZXQ9Ii4zIiBzdG9wLWNvbG9yPSIjODc1MmYzIi8+PHN0b3Agb2Zmc2V0PSIuNSIgc3RvcC1jb2xvcj0iIzU0OTdkNSIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiM0M2I0Y2EiLz48c3RvcCBvZmZzZXQ9Ii43MiIgc3RvcC1jb2xvcj0iIzI4ZTBiOSIvPjxzdG9wIG9mZnNldD0iLjk3IiBzdG9wLWNvbG9yPSIjMTlmYjliIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDEwMSA4OCI+PHBhdGggZD0iTTEwMC41IDY5LjQgODMuOCA4Ni44QTQgNCAwIDAgMSA4MSA4OEgybC0xLjEtLjNxLS41LS4zLS43LS44YTIgMiAwIDAgMSAuMy0ybDE2LjctMTcuNWE0IDQgMCAwIDEgMi44LTEuMmg3OXEuNiAwIDEuMS4zdC43LjhhMiAyIDAgMCAxLS4zIDJtLTE2LjctMzVhNCA0IDAgMCAwLTIuOC0xLjJIMmwtMS4xLjNxLS41LjMtLjcuOGEyIDIgMCAwIDAgLjMgMmwxNi43IDE3LjVhNCA0IDAgMCAwIDIuOCAxLjJoNzlsMS4xLS4zcS41LS4zLjctLjhhMiAyIDAgMCAwLS4zLTJ6TTIgMjEuOGg3OWE0IDQgMCAwIDAgMy0xLjJsMTYuNi0xNy40YTIgMiAwIDAgMCAuMy0ybC0uNy0uOS0xLS4zSDIwYTQgNCAwIDAgMC0yLjkgMS4yTC41IDE4LjZhMiAyIDAgMCAwLS4zIDJxLjIuNi43Ljl0MSAuMyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SolanaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Solana, brand colour #9945FF. */
export function SolanaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Solana", style, ...props }: SolanaLogoProps) {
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

export default SolanaLogo;
