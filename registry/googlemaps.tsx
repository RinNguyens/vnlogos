// Google Maps logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2NyI+PHBhdGggZmlsbD0iIzM0YTg1MyIgZD0iTTcwLjYgMjcxLjlhMzcxIDM3MSAwIDAgMSAyOC45IDQyLjZjNy40IDE0IDEwLjQgMjMuNSAxNS44IDQwLjMgMy4zIDkuMyA2LjMgMTIuMSAxMi43IDEyLjEgNyAwIDEwLjItNC43IDEyLjctMTIgNS0xNiA5LTI4IDE1LjQtMzkuNmE0NTAgNDUwIDAgMCAxIDQyLjgtNjAuN2M0LjEtNS40IDMwLjYtMzYuNiA0Mi41LTYxLjIgMCAwIDE0LjYtMjcgMTQuNi02NC44IDAtMzUuMy0xNC40LTU5LjgtMTQuNC01OS44TDIwMCA4MGwtMjUuMiA2Ni40LTYuMiA5LjItMS4zIDEuNi0xLjcgMi4xLTIuOSAzLjMtNC4xIDQuMkwxMzYgMTg1bC01Ni4yIDMyLjR6Ii8+PHBhdGggZmlsbD0iI2ZiYmMwNCIgZD0iTTEyLjYgMTg4LjljMTMuNyAzMS4zIDQwLjIgNTguOCA1OCA4M2w5NS0xMTIuNXMtMTMuMyAxNy41LTM3LjYgMTcuNWMtMjcgMC00OS0yMS42LTQ5LTQ4LjlhNTIgNTIgMCAwIDEgMTEuMy0zMS41bC02NC41IDE3LjN6Ii8+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTE2Ni43IDUuOGExMjcgMTI3IDAgMCAxIDc0LjkgNjNsLTc2IDkwLjVzMTEuMy0xMyAxMS4zLTMxLjZBNDkgNDkgMCAwIDAgMTI4LjEgNzljLTI0IDAtMzcuNyAxNy41LTM3LjcgMTcuNXYtNTd6Ii8+PHBhdGggZmlsbD0iIzFhNzNlOCIgZD0iTTMwIDQ1LjhDNDkgMjMuMiA4MiAwIDEyNy43IDBjMjIuMiAwIDM5IDUuOCAzOSA1LjhMOTAuMiA5Ni41aC01NHoiLz48cGF0aCBmaWxsPSIjZWE0MzM1IiBkPSJNMTIuNiAxODguOVMwIDE2NC4yIDAgMTI4LjRDMCA5NC42IDEzLjEgNjUgMzAgNDUuOGw2MC4zIDUwLjd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuNTMgNC44YTkuMiA5LjIgMCAwIDEtLjQgOC4xN2MtMS4xIDIuMDUtMi43NSAzLjc0LTQuMSA1LjYyYTE1IDE1IDAgMCAwLTEuNjcgMi43MnEtLjIyLjUtLjM5IDFsLS4zNCAxYy0uMS4zMi0uMjMuNjktLjYyLjY5SDEyYy0uNDcgMC0uNTgtLjUzLS43LS44OS0uMjgtLjg3LS41OC0xLjcxLTEuMDItMi41MmEyMSAyMSAwIDAgMC0xLjc5LTIuNjd6TTguNTQgNy43IDQuNiAxMi40MmMuNzIgMS41NCAxLjgyIDIuODYgMi44NyA0LjE4bC43My45NCA0Ljk5LTUuOTMtLjAzLjAxYy0xLjc0LjYtMy43LS4yOS00LjQtMS45OGEzIDMgMCAwIDEtLjItLjcyIDQgNCAwIDAgMSAwLTEuMnpNNS41IDMuMTZhOC45IDguOSAwIDAgMC0xLjEyIDguNzdsNC43OS01LjY5LS4wNi0uMDV6TTE0LjY2LjQ0IDEwLjgyIDVsLjAzLS4wMWEzLjU0IDMuNTQgMCAwIDEgNC42IDIuNjdjLjA3LjQ1LjA4Ljc3IDAgMS4yMnYuMDJsMy44NC00LjU2YTguNCA4LjQgMCAwIDAtNC42Mi0zLjl6bS01LjIgNS40MyA0LjctNS41OC0uMDQtLjAyQTggOCAwIDAgMCAxMS45OSAwYTguNCA4LjQgMCAwIDAtNi4xNyAyLjc3bC0uMDIuMDF6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GooglemapsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Maps, brand colour #4285F4. */
export function GooglemapsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Maps", style, ...props }: GooglemapsLogoProps) {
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

export default GooglemapsLogo;
