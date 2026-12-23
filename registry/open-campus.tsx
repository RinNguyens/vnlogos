// Open Campus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Im9wZW4tY2FtcHVzLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiMwMGVkYmUiLz48ZyBjbGlwLXBhdGg9InVybCgjb3Blbi1jYW1wdXMtYykiPjxwYXRoIGZpbGw9IiMxNDFiZWIiIGQ9Ik03NC42IDYwLjVhNyA3IDAgMCAwLTMuNyAzLjNMNzAgNjV2MTIuNkM3MCA5MiA3MCA5MS44IDcxLjkgOTRxMSAxLjIgMi4zIDEuOGwxLjIuNkgxMjdjNDcgLjEgNTEuNyAwIDUxLjgtLjNzLS4zLTEuMy0uOC0yLjVjLTItNC4zLTIuNi03LjItMi44LTEzLjctLjItNy45LjUtMTIgMi44LTE3IC41LTEuMS45LTIuMy44LTIuNS0uMS0uNC01LS40LTUxLjYtLjQtNTAuMSAwLTUxLjQgMC01Mi43LjVNNTEgMTA2LjlxMCAuNC42IDJjMiA0LjIgMi44IDcuNSAzIDE0IC4yIDguMi0uNiAxMy4yLTMgMThxLS43IDEuMy0uNiAxLjhjLjEuMyA3LjguMyA1MS43LjNoNTEuNmwxLjUtLjdhNyA3IDAgMCAwIDMuNy00Yy43LTEuOS42LTI1LjMgMC0yN2E3IDcgMCAwIDAtMy40LTMuOGwtMS42LS45SDEwM2MtNDYuNC0uMS01MS43IDAtNTEuOC4zbTIzIDQ3YTcgNyAwIDAgMC0zLjcgNGMtLjYgMS44LS42IDI1LjIgMCAyN2E4IDggMCAwIDAgMy43IDRsMS4zLjZIMTI3YzQ0IDAgNTEuNyAwIDUxLjgtLjNxMC0uNC0uNi0xLjhhNDIgNDIgMCAwIDEgLjYtMzMuOGMtLjEtLjMtNy44LS4zLTUxLjctLjNINzUuNnoiLz48L2c+PC9zdmc+Cg==";

export type OpenCampusLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Open Campus, brand colour #00EDBE. */
export function OpenCampusLogo({ size = 48, alt = "Open Campus", style, ...props }: OpenCampusLogoProps) {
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

export default OpenCampusLogo;
