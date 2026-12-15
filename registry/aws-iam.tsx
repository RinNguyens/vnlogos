// AWS IAM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBJZGVudGl0eSBhbmQgQWNjZXNzIE1hbmFnZW1lbnQgKElBTSk8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLWlhbS1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYmQwODE2Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmY1MjUyIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhd3MtaWFtLWEpIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDQuOCAxODguOGgxNjYuNFY2Ny4ySDQ0Ljh6TTIxNy42IDY0djEyOGEzIDMgMCAwIDEtMy4yIDMuMkg0MS42YTMgMyAwIDAgMS0zLjItMy4yVjY0YTMgMyAwIDAgMSAzLjItMy4yaDE3Mi44YTMgMyAwIDAgMSAzLjIgMy4ybS03Ni44IDg5LjZoNDh2LTYuNGgtNDh6bTQxLjYtMTkuMmgxNlYxMjhoLTE2em0tNDEuNiAwaDI1LjZWMTI4aC0yNS42em0tNDggMTIuOGMwLTEuOC0xLjQtMy4yLTMuMi0zLjJhMyAzIDAgMCAwLTMuMiAzLjIgMy4yIDMuMiAwIDAgMCA2LjQgMG02LjQgMGMwIDQuMi0yLjcgNy43LTYuNCA5djdoLTYuNHYtN2E5LjYgOS42IDAgMSAxIDEyLjgtOW0tMzguNCAyNS42aDU3LjZWMTYwaC0xMi44di02LjRoMTIuOFYxNDRoLTEyLjh2LTYuNGgxMi44VjEyOEg2MC44em05LjYtNTEuMmgzOC40Vjk5LjJjMC03LjQtOS0xMy44LTE5LjItMTMuOHMtMTkuMiA2LjQtMTkuMiAxMy44em0tMTYgNTQuNHYtNTEuMmEzIDMgMCAwIDEgMy4yLTMuMkg2NFY5OS4yQzY0IDg4IDc1LjUgNzkgODkuNiA3OXMyNS42IDkgMjUuNiAyMC4ydjIyLjRoNi40YTMgMyAwIDAgMSAzLjIgMy4yVjE3NmEzIDMgMCAwIDEtMy4yIDMuMmgtNjRhMyAzIDAgMCAxLTMuMi0zLjJNMTkyIDExNS4yaDYuNHYtNi40SDE5MnptLTUxLjIgMEgxNzZ2LTYuNGgtMzUuMnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWlhbS1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgSWRlbnRpdHkgYW5kIEFjY2VzcyBNYW5hZ2VtZW50IChJQU0pPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNNDQuOCAxODguOGgxNjYuNFY2Ny4ySDQ0Ljh6TTIxNy42IDY0djEyOGEzIDMgMCAwIDEtMy4yIDMuMkg0MS42YTMgMyAwIDAgMS0zLjItMy4yVjY0YTMgMyAwIDAgMSAzLjItMy4yaDE3Mi44YTMgMyAwIDAgMSAzLjIgMy4ybS03Ni44IDg5LjZoNDh2LTYuNGgtNDh6bTQxLjYtMTkuMmgxNlYxMjhoLTE2em0tNDEuNiAwaDI1LjZWMTI4aC0yNS42em0tNDggMTIuOGMwLTEuOC0xLjQtMy4yLTMuMi0zLjJhMyAzIDAgMCAwLTMuMiAzLjIgMy4yIDMuMiAwIDAgMCA2LjQgMG02LjQgMGMwIDQuMi0yLjcgNy43LTYuNCA5djdoLTYuNHYtN2E5LjYgOS42IDAgMSAxIDEyLjgtOW0tMzguNCAyNS42aDU3LjZWMTYwaC0xMi44di02LjRoMTIuOFYxNDRoLTEyLjh2LTYuNGgxMi44VjEyOEg2MC44em05LjYtNTEuMmgzOC40Vjk5LjJjMC03LjQtOS0xMy44LTE5LjItMTMuOHMtMTkuMiA2LjQtMTkuMiAxMy44em0tMTYgNTQuNHYtNTEuMmEzIDMgMCAwIDEgMy4yLTMuMkg2NFY5OS4yQzY0IDg4IDc1LjUgNzkgODkuNiA3OXMyNS42IDkgMjUuNiAyMC4ydjIyLjRoNi40YTMgMyAwIDAgMSAzLjIgMy4yVjE3NmEzIDMgMCAwIDEtMy4yIDMuMmgtNjRhMyAzIDAgMCAxLTMuMi0zLjJNMTkyIDExNS4yaDYuNHYtNi40SDE5MnptLTUxLjIgMEgxNzZ2LTYuNGgtMzUuMnoiLz48L2c+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djI1NkgweiIgbWFzaz0idXJsKCNhd3MtaWFtLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AwsIamLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS IAM, brand colour #BD0816. */
export function AwsIamLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS IAM", style, ...props }: AwsIamLogoProps) {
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

export default AwsIamLogo;
