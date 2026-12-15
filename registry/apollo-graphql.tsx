// Apollo GraphQL logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzExMmI0OSIgZD0iTTE2MC4yMyAxNzguNTJoMjcuNjNMMTQzLjc1IDY0LjA1SDExMy4yTDY5LjEgMTc4LjUyaDI3LjYzbDcuMi0xOS40aDQxLjY4bC03LjU1LTIxLjQ1aC0yNy40NGwxNy44NS00OS4yNXptOTEuMS04NC43NWE2LjY0IDYuNjQgMCAwIDAtOC4xOC00LjYzIDYuNjUgNi42NSAwIDAgMC00LjYyIDguMThBMTE1IDExNSAwIDAgMSAyNDIuNyAxMjhjMCA2My4yNS01MS40NSAxMTQuNy0xMTQuNyAxMTQuN1MxMy4zIDE5MS4yNSAxMy4zIDEyOCA2NC43NSAxMy4zIDEyOCAxMy4zYzI2LjggMCA1Mi43MiA5LjUxIDczLjE4IDI2LjQ1YTE2IDE2IDAgMCAwLTEuMjQgNi4xNyAxNiAxNiAwIDEgMCAxMS4xMi0xNS4yM0ExMjguNCAxMjguNCAwIDAgMCAxMjggMEM1Ny40MiAwIDAgNTcuNDIgMCAxMjhzNTcuNDIgMTI4IDEyOCAxMjggMTI4LTU3LjQyIDEyOC0xMjhhMTI4IDEyOCAwIDAgMC00LjY2LTM0LjIzIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE2MC4yMyAxNzguNTJoMjcuNjNMMTQzLjc1IDY0LjA1SDExMy4yTDY5LjEgMTc4LjUyaDI3LjYzbDcuMi0xOS40aDQxLjY4bC03LjU1LTIxLjQ1aC0yNy40NGwxNy44NS00OS4yNXptOTEuMS04NC43NWE2LjY0IDYuNjQgMCAwIDAtOC4xOC00LjYzIDYuNjUgNi42NSAwIDAgMC00LjYyIDguMThBMTE1IDExNSAwIDAgMSAyNDIuNyAxMjhjMCA2My4yNS01MS40NSAxMTQuNy0xMTQuNyAxMTQuN1MxMy4zIDE5MS4yNSAxMy4zIDEyOCA2NC43NSAxMy4zIDEyOCAxMy4zYzI2LjggMCA1Mi43MiA5LjUxIDczLjE4IDI2LjQ1YTE2IDE2IDAgMCAwLTEuMjQgNi4xNyAxNiAxNiAwIDEgMCAxMS4xMi0xNS4yM0ExMjguNCAxMjguNCAwIDAgMCAxMjggMEM1Ny40MiAwIDAgNTcuNDIgMCAxMjhzNTcuNDIgMTI4IDEyOCAxMjggMTI4LTU3LjQyIDEyOC0xMjhhMTI4IDEyOCAwIDAgMC00LjY2LTM0LjIzIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAxMiAxMiAxMiAxMiAwIDAgMC0uNDctMy4zNC42LjYgMCAwIDAtMS4xMy40cS40IDEuNDIuNCAyLjk0YTEwLjcgMTAuNyAwIDAgMS0zLjE2IDcuNjRBMTAuNyAxMC43IDAgMCAxIDEyIDIyLjhhMTAuNyAxMC43IDAgMCAxLTcuNjQtMy4xNkExMC43IDEwLjcgMCAwIDEgMS4yIDEyYTEwLjcgMTAuNyAwIDAgMSAzLjE2LTcuNjRBMTAuNyAxMC43IDAgMCAxIDEyIDEuMmMyLjU4IDAgNS4wMS45IDYuOTYgMi41NGExLjQ3IDEuNDcgMCAxIDAgLjg2LS44NEExMiAxMiAwIDAgMCAxMiAwbS0xLjQ0IDUuODgtNC4yIDEwLjloMi42M2wuNjktMS44NWgzLjk3bC0uNzItMi4wNEgxMC4zTDEyIDguMmwzLjAzIDguNThoMi42M2wtNC4yLTEwLjlaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ApolloGraphqlLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Apollo GraphQL, brand colour #311C87. */
export function ApolloGraphqlLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Apollo GraphQL", style, ...props }: ApolloGraphqlLogoProps) {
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

export default ApolloGraphqlLogo;
