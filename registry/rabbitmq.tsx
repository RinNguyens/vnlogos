// RabbitMQ logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iI2Y2MCIgZD0iTTI0NS43MzQgMTAyLjQzN2gtODEuOTExYTEwLjIgMTAuMiAwIDAgMS0xMC4yNjMtMTAuMjYzdi04MS45MWExMC4yIDEwLjIgMCAwIDAtMTAuMjYzLTEwLjJoLTMwLjY2YTEwLjIgMTAuMiAwIDAgMC0xMC4yNjQgMTAuMnY4MS45MWExMC4yIDEwLjIgMCAwIDEtMTAuMjYzIDEwLjI2M0g2MS40NWExMC4yIDEwLjIgMCAwIDEtMTAuMjYzLTEwLjI2M3YtODEuOTFBMTAuMiAxMC4yIDAgMCAwIDQwLjkyNCAwSDEwLjE5OUExMC4yIDEwLjIgMCAwIDAgMCAxMC4yNjN2MjM1LjUzNWExMC4yIDEwLjIgMCAwIDAgMTAuMjYzIDEwLjI2M2gyMzUuNDdhMTAuMiAxMC4yIDAgMCAwIDEwLjI2NC0xMC4yNjNWMTEyLjg5M2ExMC4yIDEwLjIgMCAwIDAtMTAuMjYzLTEwLjQ1Nm0tNDEuMTggODYuOTc5YTE1LjMzIDE1LjMzIDAgMCAxLTE1LjMzIDE1LjM5NGgtMjAuNTI2YTE1LjMzIDE1LjMzIDAgMCAxLTE1LjMzLTE1LjM5NHYtMjAuNDYyYTE1LjMzIDE1LjMzIDAgMCAxIDE1LjMzLTE1LjM5NGgyMC41MjVhMTUuMzMgMTUuMzMgMCAwIDEgMTUuMzMgMTUuMzk0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuMDM1IDkuNjAxaC03LjY3N2EuOTU2Ljk1NiAwIDAgMS0uOTYyLS45NjJWLjk2MmEuOTU2Ljk1NiAwIDAgMC0uOTYyLS45NTZIMTAuNTZhLjk1Ni45NTYgMCAwIDAtLjk2Mi45NTZWOC42NGEuOTU2Ljk1NiAwIDAgMS0uOTYyLjk2Mkg1Ljc2MmEuOTU2Ljk1NiAwIDAgMS0uOTYxLS45NjJWLjk2MkEuOTU2Ljk1NiAwIDAgMCAzLjgzOSAwSC45NTlhLjk1Ni45NTYgMCAwIDAtLjk1Ni45NjJ2MjIuMDc2QS45NTYuOTU2IDAgMCAwIC45NjUgMjRoMjIuMDdhLjk1Ni45NTYgMCAwIDAgLjk2Mi0uOTYyVjEwLjU4YS45NTYuOTU2IDAgMCAwLS45NjItLjk4em0tMy44NiA4LjE1MmExLjQzNyAxLjQzNyAwIDAgMS0xLjQzNyAxLjQ0M2gtMS45MjRhMS40MzcgMS40MzcgMCAwIDEtMS40MzYtMS40NDN2LTEuOTE3YTEuNDM3IDEuNDM3IDAgMCAxIDEuNDM2LTEuNDQzaDEuOTI0YTEuNDM3IDEuNDM3IDAgMCAxIDEuNDM3IDEuNDQzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type RabbitmqLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** RabbitMQ, brand colour #FF6600. */
export function RabbitmqLogo({ size = 48, variant = "icon", color = "currentColor", alt = "RabbitMQ", style, ...props }: RabbitmqLogoProps) {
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

export default RabbitmqLogo;
