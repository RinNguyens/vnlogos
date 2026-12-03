// AWS Lambda logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBMYW1iZGE8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLWxhbWJkYS1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYzg1MTFiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjkwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhd3MtbGFtYmRhLWEpIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODkuNjI0IDIxMS4ySDQ5Ljg5bDQzLjk0NS05MS44NTMgMTkuOTEyIDQwLjk5MnptNy4wNzktMTAwLjYzYTMuMjIgMy4yMiAwIDAgMC0yLjg4Ny0xLjgwNWgtLjAxYTMuMiAzLjIgMCAwIDAtMi44ODYgMS44Mkw0MS45MTMgMjEzLjAyMmEzLjIwMyAzLjIwMyAwIDAgMCAyLjg5MyA0LjU4bDQ2Ljg0OC0uMDAxYTMuMjEgMy4yMSAwIDAgMCAyLjktMS44M2wyNS42NS01NC4wOGEzLjE4IDMuMTggMCAwIDAtLjAxNi0yLjc2MnpNMjA3Ljk4NSAyMTEuMmgtMzkuNDc3TDEwNS4xNzQgNzguNjI0YTMuMjEgMy4yMSAwIDAgMC0yLjg5Ny0xLjgyNGgtMjUuODNsLjAzLTMyaDUwLjYyNmw2My4wNDIgMTMyLjU3M2EzLjIxIDMuMjEgMCAwIDAgMi44OTcgMS44MjdoMTQuOTQzem0zLjIwOC0zOC40aC0xNi4xMjFMMTMyLjAzIDQwLjIyN2EzLjIxIDMuMjEgMCAwIDAtMi45LTEuODI3SDczLjI3M2EzLjIwNiAzLjIwNiAwIDAgMC0zLjIwOCAzLjE5N2wtLjAzNSAzOC40YzAgLjg1MS4zMzMgMS42NjQuOTQgMi4yNjUuNi42MDIgMS40MTQuOTM4IDIuMjY3LjkzOGgyNy4wMTdsNjMuMzM3IDEzMi41NzZhMy4yIDMuMiAwIDAgMCAyLjg5MyAxLjgyNGg0NC43MDlhMy4yMDMgMy4yMDMgMCAwIDAgMy4yMDctMy4yVjE3NmMwLTEuNzY2LTEuNDM0LTMuMi0zLjIwNy0zLjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWxhbWJkYS1tb25vLWN1dCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgTGFtYmRhPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImF3cy1sYW1iZGEtYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjEwMCUiIHkyPSIwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik04OS42MjQgMjExLjJINDkuODlsNDMuOTQ1LTkxLjg1MyAxOS45MTIgNDAuOTkyem03LjA3OS0xMDAuNjNhMy4yMiAzLjIyIDAgMCAwLTIuODg3LTEuODA1aC0uMDFhMy4yIDMuMiAwIDAgMC0yLjg4NiAxLjgyTDQxLjkxMyAyMTMuMDIyYTMuMjAzIDMuMjAzIDAgMCAwIDIuODkzIDQuNThsNDYuODQ4LS4wMDFhMy4yMSAzLjIxIDAgMCAwIDIuOS0xLjgzbDI1LjY1LTU0LjA4YTMuMTggMy4xOCAwIDAgMC0uMDE2LTIuNzYyek0yMDcuOTg1IDIxMS4yaC0zOS40NzdMMTA1LjE3NCA3OC42MjRhMy4yMSAzLjIxIDAgMCAwLTIuODk3LTEuODI0aC0yNS44M2wuMDMtMzJoNTAuNjI2bDYzLjA0MiAxMzIuNTczYTMuMjEgMy4yMSAwIDAgMCAyLjg5NyAxLjgyN2gxNC45NDN6bTMuMjA4LTM4LjRoLTE2LjEyMUwxMzIuMDMgNDAuMjI3YTMuMjEgMy4yMSAwIDAgMC0yLjktMS44MjdINzMuMjczYTMuMjA2IDMuMjA2IDAgMCAwLTMuMjA4IDMuMTk3bC0uMDM1IDM4LjRjMCAuODUxLjMzMyAxLjY2NC45NCAyLjI2NS42LjYwMiAxLjQxNC45MzggMi4yNjcuOTM4aDI3LjAxN2w2My4zMzcgMTMyLjU3NmEzLjIgMy4yIDAgMCAwIDIuODkzIDEuODI0aDQ0LjcwOWEzLjIwMyAzLjIwMyAwIDAgMCAzLjIwNy0zLjJWMTc2YzAtMS43NjYtMS40MzQtMy4yLTMuMjA3LTMuMiIvPjwvZz48L21hc2s+PC9kZWZzPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiIG1hc2s9InVybCgjYXdzLWxhbWJkYS1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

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
