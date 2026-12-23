// Reserve Rights logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InJlc2VydmUtcmlnaHRzLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiMwMTUxYWYiLz48ZyBjbGlwLXBhdGg9InVybCgjcmVzZXJ2ZS1yaWdodHMtYykiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik05MiA2MC42Yy0uMi4yLS4yIDMuNi0uMiAxMy45IDAgMTMgMCAxMy43LS41IDE0LS40LjUtMS42LjUtMTEuOC41LTEwLjcgMC0xMS41IDAtMTEuOC41LS43LjctLjcgMTkgMCAxOS42LjQuNCAxLjYuNCAxMS44LjQgMTAuOCAwIDExLjUgMCAxMS44LjUuNi42LjcgMjguNi4xIDI5LjQtLjQuNC0uOC41LTEyIC41cS0xMS42LjEtMTEuOC40Yy0uNS40LS41IDE5LjMgMCAxOS42cS4yLjQgMTEuOS40YzExLjEgMCAxMS41LjEgMTEuOS41LjMuNS4zIDIuOC4zIDE0LjF2MTMuNmwuNi40YzEgLjcgMTkuMS40IDE5LjYtLjIuMy0uNS4zLTIuOC4zLTE0LjFWMTYxbC42LS4zYy45LS42IDIzLjUtLjYgMjQuNCAwbC42LjN2MTMuNmMwIDExLjMgMCAxMy42LjMgMTQgLjUuNyAxOC42IDEgMTkuNi4zbC42LS40di0xMy42YTc3IDc3IDAgMCAxIC4zLTE0Yy4zLS41LjgtLjUgMTItLjZxMTEuNiAwIDExLjgtLjRjLjUtLjMuNS0xOS4yIDAtMTkuNnEtLjItLjMtMTEuOS0uNGMtMTEuMSAwLTExLjYgMC0xMS45LS41LS42LS44LS41LTI5IC4xLTI5LjUuNC0uNCAxLjYtLjQgMTEuOS0uNCAxMC43IDAgMTEuMyAwIDExLjctLjUuNy0uNy42LTE5IDAtMTkuNi0uNC0uNC0xLjYtLjQtMTEuOS0uNC0xMC43IDAtMTEuMyAwLTExLjctLjVzLS40LTEuNy0uNC0xNGMwLTEyLjcgMC0xMy41LS41LTEzLjgtLjctLjctMTktLjctMTkuNiAwLS40LjQtLjQgMS44LS40IDE0IDAgMTIuNyAwIDEzLjUtLjUgMTMuOXMtMjMuNy42LTI0LjYuMmMtLjQtLjMtLjUtLjctLjUtMTMuOSAwLTExLjkgMC0xMy42LS40LTE0LjFsLS4zLS41aC05LjZjLTcuMSAwLTkuNiAwLTkuOS4zbTQ1LjQgNDkuMmMuMy4yLjMgMy45LjMgMTQuOXYxNC41bC0uNS40Yy0uOC42LTIzLjUuNi0yNC40IDBsLS41LS40di0xNC41YzAtMTEgMC0xNC43LjMtMTQuOS40LS40IDI0LjQtLjQgMjQuOCAwIi8+PC9nPjwvc3ZnPgo=";

export type ReserveRightsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Reserve Rights, brand colour #0151AF. */
export function ReserveRightsLogo({ size = 48, alt = "Reserve Rights", style, ...props }: ReserveRightsLogoProps) {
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

export default ReserveRightsLogo;
