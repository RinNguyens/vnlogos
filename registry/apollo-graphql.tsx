// Apollo GraphQL logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzExMmI0OSIgZD0iTTE2MC4yMjcgMTc4LjUxOWgyNy42M0wxNDMuNzUgNjQuMDQ5aC0zMC41NDlsLTQ0LjEwNyAxMTQuNDdoMjcuNjMybDcuMjA4LTE5LjM5aDQxLjY3NWwtNy41NDQtMjEuNDU2aC0yNy40NGwxNy44NS00OS4yNTR6bTkxLjExMi04NC43NTFhNi42NCA2LjY0IDAgMCAwLTguMTg1LTQuNjI3IDYuNjUgNi42NSAwIDAgMC00LjYyOCA4LjE4M0ExMTQuNyAxMTQuNyAwIDAgMSAyNDIuNzA0IDEyOGMwIDYzLjI0OC01MS40NTYgMTE0LjcwMi0xMTQuNzA0IDExNC43MDJTMTMuMjk3IDE5MS4yNDggMTMuMjk3IDEyOEMxMy4yOTcgNjQuNzUxIDY0Ljc1MiAxMy4yOTYgMTI4IDEzLjI5NmMyNi43OTMgMCA1Mi43MTggOS41MTggNzMuMTc5IDI2LjQ1NmExNS45IDE1LjkgMCAwIDAtMS4yMzggNi4xNzNjMCA4LjgzNSA3LjE2MiAxNS45OTcgMTUuOTk3IDE1Ljk5N3MxNS45OTctNy4xNjIgMTUuOTk3LTE1Ljk5Ny03LjE2Mi0xNS45OTctMTUuOTk3LTE1Ljk5N2MtMS43MDEgMC0zLjMzOC4yNzEtNC44NzYuNzYzQzE4OC4wMjIgMTEuMDU2IDE1OC41MTMgMCAxMjggMCA1Ny40MjEgMCAwIDU3LjQyIDAgMTI4YzAgNzAuNTc5IDU3LjQyMSAxMjcuOTk5IDEyOCAxMjcuOTk5UzI1NiAxOTguNTc5IDI1NiAxMjhhMTI4IDEyOCAwIDAgMC00LjY2MS0zNC4yMzIiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTE2MC4yMjcgMTc4LjUxOWgyNy42M0wxNDMuNzUgNjQuMDQ5aC0zMC41NDlsLTQ0LjEwNyAxMTQuNDdoMjcuNjMybDcuMjA4LTE5LjM5aDQxLjY3NWwtNy41NDQtMjEuNDU2aC0yNy40NGwxNy44NS00OS4yNTR6bTkxLjExMi04NC43NTFhNi42NCA2LjY0IDAgMCAwLTguMTg1LTQuNjI3IDYuNjUgNi42NSAwIDAgMC00LjYyOCA4LjE4M0ExMTQuNyAxMTQuNyAwIDAgMSAyNDIuNzA0IDEyOGMwIDYzLjI0OC01MS40NTYgMTE0LjcwMi0xMTQuNzA0IDExNC43MDJTMTMuMjk3IDE5MS4yNDggMTMuMjk3IDEyOEMxMy4yOTcgNjQuNzUxIDY0Ljc1MiAxMy4yOTYgMTI4IDEzLjI5NmMyNi43OTMgMCA1Mi43MTggOS41MTggNzMuMTc5IDI2LjQ1NmExNS45IDE1LjkgMCAwIDAtMS4yMzggNi4xNzNjMCA4LjgzNSA3LjE2MiAxNS45OTcgMTUuOTk3IDE1Ljk5N3MxNS45OTctNy4xNjIgMTUuOTk3LTE1Ljk5Ny03LjE2Mi0xNS45OTctMTUuOTk3LTE1Ljk5N2MtMS43MDEgMC0zLjMzOC4yNzEtNC44NzYuNzYzQzE4OC4wMjIgMTEuMDU2IDE1OC41MTMgMCAxMjggMCA1Ny40MjEgMCAwIDU3LjQyIDAgMTI4YzAgNzAuNTc5IDU3LjQyMSAxMjcuOTk5IDEyOCAxMjcuOTk5UzI1NiAxOTguNTc5IDI1NiAxMjhhMTI4IDEyOCAwIDAgMC00LjY2MS0zNC4yMzIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MiAwIDAgNS4zNzMgMCAxMmMwIDYuNjI4IDUuMzcyIDEyIDEyIDEyIDYuNjI3IDAgMTItNS4zNzIgMTItMTJhMTIgMTIgMCAwIDAtLjQ3My0zLjM0My42LjYgMCAwIDAtMS4xMjcuNDA5aC0uMDAyYy4yNjUuOTQzLjQwMiAxLjkyOC40MDIgMi45MzRhMTAuNzMgMTAuNzMgMCAwIDEtMy4xNjMgNy42MzdBMTAuNzMgMTAuNzMgMCAwIDEgMTIgMjIuOGExMC43MyAxMC43MyAwIDAgMS03LjYzNy0zLjE2M0ExMC43MyAxMC43MyAwIDAgMSAxLjIgMTJhMTAuNzMgMTAuNzMgMCAwIDEgMy4xNjMtNy42MzdBMTAuNzMgMTAuNzMgMCAwIDEgMTIgMS4yYzIuNTc2IDAgNS4wMTMuODk2IDYuOTU4IDIuNTRhMS40NjYgMS40NjYgMCAxIDAgLjg2Mi0uODRBMTEuOTUgMTEuOTUgMCAwIDAgMTIgMG0tMS40NCA1Ljg4LTQuMiAxMC45MDJoMi42M2wuNjg3LTEuODQ4aDMuOTY5bC0uNzE5LTIuMDQyaC0yLjYxM2wxLjctNC42OTEgMy4wMjQgOC41OGgyLjYzMUwxMy40NyA1Ljg4WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
