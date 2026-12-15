// Prisma logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMCI+PHBhdGggZD0iTTI1NC4zIDIzNS41IDE0OCA5LjdBMTcgMTcgMCAwIDAgMTMzLjUgMGExNyAxNyAwIDAgMC0xNS42IDhMMi42IDE5NC45YTE4IDE4IDAgMCAwIC4yIDE4LjhMNTkuMiAzMDFhMTggMTggMCAwIDAgMjAuNCA3LjVMMjQzLjIgMjYwYTE4IDE4IDAgMCAwIDExLjItOS43IDE4IDE4IDAgMCAwIDAtMTQuOG0tMjMuOCA5LjctMTM4LjggNDFhNS44IDUuOCAwIDAgMS03LjQtNi42TDEzMy45IDQyYy45LTQuNSA3LTUuMiA5LTFsOTEuOCAxOTVhNi42IDYuNiAwIDAgMS00LjIgOS4xIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMCI+PHBhdGggZD0iTTI1NC4zIDIzNS41IDE0OCA5LjdBMTcgMTcgMCAwIDAgMTMzLjUgMGExNyAxNyAwIDAgMC0xNS42IDhMMi42IDE5NC45YTE4IDE4IDAgMCAwIC4yIDE4LjhMNTkuMiAzMDFhMTggMTggMCAwIDAgMjAuNCA3LjVMMjQzLjIgMjYwYTE4IDE4IDAgMCAwIDExLjItOS43IDE4IDE4IDAgMCAwIDAtMTQuOG0tMjMuOCA5LjctMTM4LjggNDFhNS44IDUuOCAwIDAgMS03LjQtNi42TDEzMy45IDQyYy45LTQuNSA3LTUuMiA5LTFsOTEuOCAxOTVhNi42IDYuNiAwIDAgMS00LjIgOS4xIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuOCAxOC4yOSAxMy41Ni43NUExLjMgMS4zIDAgMCAwIDEyLjQyIDBhMS4zIDEuMyAwIDAgMC0xLjIuNjNsLTguOTUgMTQuNWExLjQgMS40IDAgMCAwIC4wMSAxLjQ1bDQuMzggNi43OGExLjQgMS40IDAgMCAwIDEuNTguNThsMTIuNy0zLjc2YTEuMzggMS4zOCAwIDAgMCAuODctMS44OW0tMS44NS43NUw5LjE4IDIyLjIyYS40NS40NSAwIDAgMS0uNTctLjUybDMuODUtMTguNDNjLjA3LS4zNS41NC0uNC43LS4wOGw3LjEyIDE1LjEzYS41Mi41MiAwIDAgMS0uMzIuNzIiLz48L3N2Zz4K\") center / contain no-repeat";

export type PrismaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Prisma, brand colour #2D3748. */
export function PrismaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Prisma", style, ...props }: PrismaLogoProps) {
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

export default PrismaLogo;
