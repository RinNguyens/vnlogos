// WP Engine logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzQwYmFjOCIgZD0iTTg2Ljg0IDI1Nmg4Mi4zMnYtNjIuMjQzbC0yMC4wNzgtMjAuMDc5aC00Mi42NjZsLTE5LjU3NyAyMC4wNzl6TTE5My4yNTQgODYuODRsLTE5LjU3NyAxOS41NzZ2NDMuMTY4bDE5LjU3NyAxOS41NzdIMjU2Vjg2LjgzOXpNMTY5LjE2IDBIODYuODM5djYyLjc0NWwxOS41NzcgMTkuNTc3aDQyLjY2NmwyMC4wNzktMTkuNTc3ek0yNTYgMjU2di02Mi4yNDNsLTE5LjU3Ni0yMC4wNzloLTYyLjc0NlYyNTZ6TTE5LjU3NiAwIDAgMTkuNTc2djYyLjc0Nmg4Mi4zMjJWMHptMTU0LjEwMiAwdjYyLjc0NWwxOS41NzcgMTkuNTc3SDI1NlYwek0xMjggMTQwLjA0N2MtNi41MjUgMC0xMS41NDUtNS41MjItMTEuNTQ1LTExLjU0NSAwLTYuNTI2IDUuNTIxLTExLjU0NSAxMS41NDUtMTEuNTQ1IDYuNTI1IDAgMTEuNTQ1IDUuNTIxIDExLjU0NSAxMS41NDUgMCA2LjAyMy01LjAyIDExLjU0NS0xMS41NDUgMTEuNTQ1TTgyLjMyMiA4Ni44NEgwdjgyLjMyMmg2Mi4yNDNsMjAuMDc5LTE5LjU3N3ptMCAxMDYuOTE4LTIwLjA3OS0yMC4wNzlIMFYyNTZoNjIuMjQzbDIwLjA3OS0xOS41NzZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4xNDUgMHY1Ljg2N0w5Ljk5IDcuNzFoNC4wMjJsMS44NDUtMS44NDRWMHptOC4xNDUgMHY1Ljg2N2wxLjg0NSAxLjg0NGg1Ljg2NFYuMDAxek0xLjg0NSAwIDAgMS44NDV2NS44NjZoNy43MTJWMHpNMCA4LjE0NnY3LjcxaDUuODY2bDEuODQ1LTEuODQ0VjguMTQ1em0xOC4xMzMgMEwxNi4yOSA5Ljk4OXY0LjAyMmwxLjg0NSAxLjg0NUgyNFY4LjE0NXptLTYuMTQ3IDIuNzVhMS4xMDUgMS4xMDUgMCAwIDAgLjAxNCAyLjIxQTEuMTA1IDEuMTA1IDAgMCAwIDEzLjEwNSAxMmExLjEwNSAxLjEwNSAwIDAgMC0xLjExOC0xLjEwNHpNMCAxNi4yOVYyNGg1Ljg2NmwxLjg0NS0xLjg0MnYtNC4wMjNMNS44NjYgMTYuMjl6bTkuOTg4IDAtMS44NDMgMS44NDVWMjRoNy43MXYtNS44NjZMMTQuMDEgMTYuMjl6bTYuMyAwVjI0SDI0di01Ljg2NWwtMS44NDItMS44NDV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WpengineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WP Engine, brand colour #0ECAD4. */
export function WpengineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WP Engine", style, ...props }: WpengineLogoProps) {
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

export default WpengineLogo;
