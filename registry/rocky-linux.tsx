// Rocky Linux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJvY2t5IExpbnV4PC90aXRsZT48cGF0aCBmaWxsPSIjMTBiOTgxIiBkPSJNMjQ4LjkgMTcwLjJxNy0xOS45IDcuMS00Mi4yYTEyOCAxMjggMCAxIDAtMjE5LjIgODkuOEwxNjYuNiA4Ny45bDMyIDMyLjF6TTIyNS41IDIxMWwtNTguOS01OC44LTkyLjIgOTIuMkExMjggMTI4IDAgMCAwIDIyNS41IDIxMSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJvY2t5IExpbnV4PC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yNDguOSAxNzAuMnE3LTE5LjkgNy4xLTQyLjJhMTI4IDEyOCAwIDEgMC0yMTkuMiA4OS44TDE2Ni42IDg3LjlsMzIgMzIuMXpNMjI1LjUgMjExbC01OC45LTU4LjgtOTIuMiA5Mi4yQTEyOCAxMjggMCAwIDAgMjI1LjUgMjExIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RockyLinuxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Rocky Linux, brand colour #10B981. */
export function RockyLinuxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Rocky Linux", style, ...props }: RockyLinuxLogoProps) {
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

export default RockyLinuxLogo;
