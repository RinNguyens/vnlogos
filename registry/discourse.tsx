// Discourse logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjEwMyAwQzE4LjY2NiAwIDI0IDUuNDg1IDI0IDExLjk5N2MwIDYuNTEtNS4zMyAxMS45OS0xMS45IDExLjk5TDAgMjRWMTEuNzlDMCA1LjI4IDUuNTMyIDAgMTIuMTAzIDBtLjExNiA0LjU2M2E3LjQgNy40IDAgMCAwLTYuMzM3IDMuNTcgNy4yNSA3LjI1IDAgMCAwLS4xNDggNy4yMkw0LjQgMTkuNjFsNC43OTQtMS4wNzRhNy40MiA3LjQyIDAgMCAwIDguMTM2LTEuMzkgNy4yNiA3LjI2IDAgMCAwIDEuNzM3LTcuOTk3IDcuMzc1IDcuMzc1IDAgMCAwLTYuODQtNC41ODV6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjEwMyAwQzE4LjY2NiAwIDI0IDUuNDg1IDI0IDExLjk5N2MwIDYuNTEtNS4zMyAxMS45OS0xMS45IDExLjk5TDAgMjRWMTEuNzlDMCA1LjI4IDUuNTMyIDAgMTIuMTAzIDBtLjExNiA0LjU2M2E3LjQgNy40IDAgMCAwLTYuMzM3IDMuNTcgNy4yNSA3LjI1IDAgMCAwLS4xNDggNy4yMkw0LjQgMTkuNjFsNC43OTQtMS4wNzRhNy40MiA3LjQyIDAgMCAwIDguMTM2LTEuMzkgNy4yNiA3LjI2IDAgMCAwIDEuNzM3LTcuOTk3IDcuMzc1IDcuMzc1IDAgMCAwLTYuODQtNC41ODV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMTAzIDBDMTguNjY2IDAgMjQgNS40ODUgMjQgMTEuOTk3YzAgNi41MS01LjMzIDExLjk5LTExLjkgMTEuOTlMMCAyNFYxMS43OUMwIDUuMjggNS41MzIgMCAxMi4xMDMgMG0uMTE2IDQuNTYzYTcuNCA3LjQgMCAwIDAtNi4zMzcgMy41NyA3LjI1IDcuMjUgMCAwIDAtLjE0OCA3LjIyTDQuNCAxOS42MWw0Ljc5NC0xLjA3NGE3LjQyIDcuNDIgMCAwIDAgOC4xMzYtMS4zOSA3LjI2IDcuMjYgMCAwIDAgMS43MzctNy45OTcgNy4zNzUgNy4zNzUgMCAwIDAtNi44NC00LjU4NXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DiscourseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Discourse, brand colour #000000. */
export function DiscourseLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Discourse", style, ...props }: DiscourseLogoProps) {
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

export default DiscourseLogo;
