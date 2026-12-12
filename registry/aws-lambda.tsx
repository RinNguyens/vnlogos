// AWS Lambda logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBMYW1iZGE8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLWxhbWJkYS1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYzg1MTFiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjkwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhd3MtbGFtYmRhLWEpIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODkuNjI0IDIxMS4ySDQ5Ljg5bDQzLjk0NS05MS44NTMgMTkuOTEyIDQwLjk5MnptNy4wNzktMTAwLjYzYTMuMjIgMy4yMiAwIDAgMC0yLjg4Ny0xLjgwNWgtLjAxYTMuMiAzLjIgMCAwIDAtMi44ODYgMS44Mkw0MS45MTMgMjEzLjAyMmEzLjIwMyAzLjIwMyAwIDAgMCAyLjg5MyA0LjU4bDQ2Ljg0OC0uMDAxYTMuMjEgMy4yMSAwIDAgMCAyLjktMS44M2wyNS42NS01NC4wOGEzLjE4IDMuMTggMCAwIDAtLjAxNi0yLjc2MnpNMjA3Ljk4NSAyMTEuMmgtMzkuNDc3TDEwNS4xNzQgNzguNjI0YTMuMjEgMy4yMSAwIDAgMC0yLjg5Ny0xLjgyNGgtMjUuODNsLjAzLTMyaDUwLjYyNmw2My4wNDIgMTMyLjU3M2EzLjIxIDMuMjEgMCAwIDAgMi44OTcgMS44MjdoMTQuOTQzem0zLjIwOC0zOC40aC0xNi4xMjFMMTMyLjAzIDQwLjIyN2EzLjIxIDMuMjEgMCAwIDAtMi45LTEuODI3SDczLjI3M2EzLjIwNiAzLjIwNiAwIDAgMC0zLjIwOCAzLjE5N2wtLjAzNSAzOC40YzAgLjg1MS4zMzMgMS42NjQuOTQgMi4yNjUuNi42MDIgMS40MTQuOTM4IDIuMjY3LjkzOGgyNy4wMTdsNjMuMzM3IDEzMi41NzZhMy4yIDMuMiAwIDAgMCAyLjg5MyAxLjgyNGg0NC43MDlhMy4yMDMgMy4yMDMgMCAwIDAgMy4yMDctMy4yVjE3NmMwLTEuNzY2LTEuNDM0LTMuMi0zLjIwNy0zLjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWxhbWJkYS1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgTGFtYmRhPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNODkuNjI0IDIxMS4ySDQ5Ljg5bDQzLjk0NS05MS44NTMgMTkuOTEyIDQwLjk5MnptNy4wNzktMTAwLjYzYTMuMjIgMy4yMiAwIDAgMC0yLjg4Ny0xLjgwNWgtLjAxYTMuMiAzLjIgMCAwIDAtMi44ODYgMS44Mkw0MS45MTMgMjEzLjAyMmEzLjIwMyAzLjIwMyAwIDAgMCAyLjg5MyA0LjU4bDQ2Ljg0OC0uMDAxYTMuMjEgMy4yMSAwIDAgMCAyLjktMS44M2wyNS42NS01NC4wOGEzLjE4IDMuMTggMCAwIDAtLjAxNi0yLjc2MnpNMjA3Ljk4NSAyMTEuMmgtMzkuNDc3TDEwNS4xNzQgNzguNjI0YTMuMjEgMy4yMSAwIDAgMC0yLjg5Ny0xLjgyNGgtMjUuODNsLjAzLTMyaDUwLjYyNmw2My4wNDIgMTMyLjU3M2EzLjIxIDMuMjEgMCAwIDAgMi44OTcgMS44MjdoMTQuOTQzem0zLjIwOC0zOC40aC0xNi4xMjFMMTMyLjAzIDQwLjIyN2EzLjIxIDMuMjEgMCAwIDAtMi45LTEuODI3SDczLjI3M2EzLjIwNiAzLjIwNiAwIDAgMC0zLjIwOCAzLjE5N2wtLjAzNSAzOC40YzAgLjg1MS4zMzMgMS42NjQuOTQgMi4yNjUuNi42MDIgMS40MTQuOTM4IDIuMjY3LjkzOGgyNy4wMTdsNjMuMzM3IDEzMi41NzZhMy4yIDMuMiAwIDAgMCAyLjg5MyAxLjgyNGg0NC43MDlhMy4yMDMgMy4yMDMgMCAwIDAgMy4yMDctMy4yVjE3NmMwLTEuNzY2LTEuNDM0LTMuMi0zLjIwNy0zLjIiLz48L2c+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djI1NkgweiIgbWFzaz0idXJsKCNhd3MtbGFtYmRhLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
