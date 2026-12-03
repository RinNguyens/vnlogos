// Solana logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5OTQ1ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIzLjg3NiAxOC4wMzEtMy45NjIgNC4xNGEuOS45IDAgMCAxLS4zMDYuMjEuOS45IDAgMCAxLS4zNjcuMDc0SC40NmEuNDcuNDcgMCAwIDEtLjI1Mi0uMDczLjQ1LjQ1IDAgMCAxLS4xNy0uMTk2LjQ0LjQ0IDAgMCAxLS4wMzEtLjI1NS40NC40NCAwIDAgMSAuMTE3LS4yM2wzLjk2NS00LjEzOWEuOS45IDAgMCAxIC4zMDUtLjIxLjkuOSAwIDAgMSAuMzY2LS4wNzVoMTguNzhhLjQ3LjQ3IDAgMCAxIC4yNTIuMDc0LjQ1LjQ1IDAgMCAxIC4xNy4xOTYuNDQuNDQgMCAwIDEgLjAzMS4yNTUuNDQuNDQgMCAwIDEtLjExNy4yM20tMy45NjItOC4zMzVhLjkuOSAwIDAgMC0uMzA2LS4yMS45LjkgMCAwIDAtLjM2Ny0uMDc1SC40NmEuNDcuNDcgMCAwIDAtLjI1Mi4wNzMuNDUuNDUgMCAwIDAtLjE3LjE5Ny40NC40NCAwIDAgMC0uMDMxLjI1NC40NC40NCAwIDAgMCAuMTE3LjIzbDMuOTY1IDQuMTRhLjkuOSAwIDAgMCAuMzA1LjIxLjkuOSAwIDAgMCAuMzY2LjA3NGgxOC43OGEuNDcuNDcgMCAwIDAgLjI1Mi0uMDczLjQ1LjQ1IDAgMCAwIC4xNy0uMTk2LjQ0LjQ0IDAgMCAwIC4wMzEtLjI1NS40NC40NCAwIDAgMC0uMTE3LS4yM3pNLjQ2IDYuNzIzaDE4Ljc4MmEuOS45IDAgMCAwIC4zNjctLjA3NS45LjkgMCAwIDAgLjMwNi0uMjFsMy45NjItNC4xNGEuNDQuNDQgMCAwIDAgLjExNy0uMjMuNDQuNDQgMCAwIDAtLjAzMi0uMjU0LjQ1LjQ1IDAgMCAwLS4xNy0uMTk2LjQ3LjQ3IDAgMCAwLS4yNTItLjA3M0g0Ljc2YS45LjkgMCAwIDAtLjM2Ni4wNzQuOS45IDAgMCAwLS4zMDUuMjFMLjEyNSA1Ljk3YS40NC40NCAwIDAgMC0uMTE3LjIzLjQ0LjQ0IDAgMCAwIC4wMy4yNTQuNDUuNDUgMCAwIDAgLjE3LjE5Ni40Ny40NyAwIDAgMCAuMjUyLjA3NHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuODc2IDE4LjAzMS0zLjk2MiA0LjE0YS45LjkgMCAwIDEtLjMwNi4yMS45LjkgMCAwIDEtLjM2Ny4wNzRILjQ2YS40Ny40NyAwIDAgMS0uMjUyLS4wNzMuNDUuNDUgMCAwIDEtLjE3LS4xOTYuNDQuNDQgMCAwIDEtLjAzMS0uMjU1LjQ0LjQ0IDAgMCAxIC4xMTctLjIzbDMuOTY1LTQuMTM5YS45LjkgMCAwIDEgLjMwNS0uMjEuOS45IDAgMCAxIC4zNjYtLjA3NWgxOC43OGEuNDcuNDcgMCAwIDEgLjI1Mi4wNzQuNDUuNDUgMCAwIDEgLjE3LjE5Ni40NC40NCAwIDAgMSAuMDMxLjI1NS40NC40NCAwIDAgMS0uMTE3LjIzbS0zLjk2Mi04LjMzNWEuOS45IDAgMCAwLS4zMDYtLjIxLjkuOSAwIDAgMC0uMzY3LS4wNzVILjQ2YS40Ny40NyAwIDAgMC0uMjUyLjA3My40NS40NSAwIDAgMC0uMTcuMTk3LjQ0LjQ0IDAgMCAwLS4wMzEuMjU0LjQ0LjQ0IDAgMCAwIC4xMTcuMjNsMy45NjUgNC4xNGEuOS45IDAgMCAwIC4zMDUuMjEuOS45IDAgMCAwIC4zNjYuMDc0aDE4Ljc4YS40Ny40NyAwIDAgMCAuMjUyLS4wNzMuNDUuNDUgMCAwIDAgLjE3LS4xOTYuNDQuNDQgMCAwIDAgLjAzMS0uMjU1LjQ0LjQ0IDAgMCAwLS4xMTctLjIzek0uNDYgNi43MjNoMTguNzgyYS45LjkgMCAwIDAgLjM2Ny0uMDc1LjkuOSAwIDAgMCAuMzA2LS4yMWwzLjk2Mi00LjE0YS40NC40NCAwIDAgMCAuMTE3LS4yMy40NC40NCAwIDAgMC0uMDMyLS4yNTQuNDUuNDUgMCAwIDAtLjE3LS4xOTYuNDcuNDcgMCAwIDAtLjI1Mi0uMDczSDQuNzZhLjkuOSAwIDAgMC0uMzY2LjA3NC45LjkgMCAwIDAtLjMwNS4yMUwuMTI1IDUuOTdhLjQ0LjQ0IDAgMCAwLS4xMTcuMjMuNDQuNDQgMCAwIDAgLjAzLjI1NC40NS40NSAwIDAgMCAuMTcuMTk2LjQ3LjQ3IDAgMCAwIC4yNTIuMDc0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
