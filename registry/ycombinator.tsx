// Y Combinator logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZiNjUxZSIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTExOS4zNzQgMTQ0Ljc0NiA3NS40MzMgNjIuNDMyaDIwLjA4MWwyNS44NDggNTIuMDkycS41OTcgMS4zOTIgMS4zOTIgMi44ODN0MS4zOTEgMy4wODJxLjM5OC41OTYuNTk3IDEuMDk0LjE5OS40OTYuMzk4Ljg5NGE2NiA2NiAwIDAgMSAxLjc5IDMuODc3cS43OTUgMS44OSAxLjM5IDMuNDggMS41OTEtMy4zODEgMy40OC03LjI1NyAxLjg5LTMuODc4IDMuODc3LTguMDUzbDI2LjI0Ni01Mi4wOTJoMTguNjlsLTQ0LjM0IDgzLjMwOHY1My4wODdoLTE2Ljl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAyNFYwaDI0djI0ek02Ljk1MSA1Ljg5Nmw0LjExMiA3LjcwOHY1LjA2NGgxLjU4M3YtNC45NzJsNC4xNDgtNy43OTloLTEuNzQ5bC0yLjQ1NyA0Ljg3NWMtLjM3Mi43NDUtLjY4OCAxLjQzNC0uNjg4IDEuNDM0cy0uMjk3LS43MDgtLjY1MS0xLjQzNEw4LjgzMSA1Ljg5NnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type YcombinatorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Y Combinator, brand colour #F0652F. */
export function YcombinatorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Y Combinator", style, ...props }: YcombinatorLogoProps) {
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

export default YcombinatorLogo;
