// AWS Lambda logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBMYW1iZGE8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLWxhbWJkYS1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYzg1MTFiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjkwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhd3MtbGFtYmRhLWEpIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODkuNiAyMTEuMkg1MGw0NC05MS45IDE5LjggNDF6bTcuMS0xMDAuNmEzIDMgMCAwIDAtMi45LTEuOCAzIDMgMCAwIDAtMi45IDEuOEw0MiAyMTNhMy4yIDMuMiAwIDAgMCAzIDQuNmg0Ni44YTMgMyAwIDAgMCAyLjktMS44bDI1LjYtNTQuMWEzIDMgMCAwIDAgMC0yLjh6TTIwOCAyMTEuMmgtMzkuNUwxMDUuMiA3OC42YTMgMyAwIDAgMC0zLTEuOEg3Ni41di0zMmg1MC43bDYzIDEzMi42YTMgMyAwIDAgMCAzIDEuOEgyMDh6bTMuMi0zOC40SDE5NUwxMzIgNDAuMmEzIDMgMCAwIDAtMy0xLjhINzMuM2EzIDMgMCAwIDAtMy4yIDMuMlY4MHEwIDEuMy45IDIuM3QyLjIuOWgyN2w2My40IDEzMi42YTMgMyAwIDAgMCAyLjkgMS44aDQ0LjdhMyAzIDAgMCAwIDMuMi0zLjJWMTc2YzAtMS44LTEuNC0zLjItMy4yLTMuMiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWxhbWJkYS1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgTGFtYmRhPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNODkuNiAyMTEuMkg1MGw0NC05MS45IDE5LjggNDF6bTcuMS0xMDAuNmEzIDMgMCAwIDAtMi45LTEuOCAzIDMgMCAwIDAtMi45IDEuOEw0MiAyMTNhMy4yIDMuMiAwIDAgMCAzIDQuNmg0Ni44YTMgMyAwIDAgMCAyLjktMS44bDI1LjYtNTQuMWEzIDMgMCAwIDAgMC0yLjh6TTIwOCAyMTEuMmgtMzkuNUwxMDUuMiA3OC42YTMgMyAwIDAgMC0zLTEuOEg3Ni41di0zMmg1MC43bDYzIDEzMi42YTMgMyAwIDAgMCAzIDEuOEgyMDh6bTMuMi0zOC40SDE5NUwxMzIgNDAuMmEzIDMgMCAwIDAtMy0xLjhINzMuM2EzIDMgMCAwIDAtMy4yIDMuMlY4MHEwIDEuMy45IDIuM3QyLjIuOWgyN2w2My40IDEzMi42YTMgMyAwIDAgMCAyLjkgMS44aDQ0LjdhMyAzIDAgMCAwIDMuMi0zLjJWMTc2YzAtMS44LTEuNC0zLjItMy4yLTMuMiIvPjwvZz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI2F3cy1sYW1iZGEtbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AwsLambdaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS Lambda, brand colour #C8511B. */
export function AwsLambdaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS Lambda", style, ...props }: AwsLambdaLogoProps) {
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

export default AwsLambdaLogo;
