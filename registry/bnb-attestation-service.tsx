// BNB Attestation Service logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJuYi1hdHRlc3RhdGlvbi1zZXJ2aWNlLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiNlZDZjNDQiLz48ZyBjbGlwLXBhdGg9InVybCgjYm5iLWF0dGVzdGF0aW9uLXNlcnZpY2UtYykiPjxwYXRoIGZpbGw9IiNmZWZlZmMiIGQ9Ik0xMDIgNjkuM0EyNiAyNiAwIDAgMCA4MS44IDg5Yy0uNyAzLjEtLjggNjguNCAwIDcyLjJxMy4yIDE3IDE5LjggMjAuMmMyLjguNiAzOSAuNyA0MS43LjEgOC4zLTEuNyAxNi02LjYgMjAuMS0xMi43YTMwIDMwIDAgMCAwIDUuMy0xMi44IDMyIDMyIDAgMCAwLTExLjYtMzEuMnEtNC0zLTQuOC0yLjdhNTQgNTQgMCAwIDAtNi41IDEyLjhxLjMuNiAyIDJjNC44IDMuNyA3IDkuNCA2LjIgMTUuN2ExNiAxNiAwIDAgMS0xMCAxMi45bC0yLjEuOWgtMzguNWwtMS41LS43YTEwIDEwIDAgMCAxLTUuNC03Yy0uMi0xLS4yLTkuNi0uMi0zNFY5Mi4ybC42LTEuM3ExLjUtMy44IDUuMy01LjZsMi4yLTFoNy4xYzYuOCAwIDcuMiAwIDguOS41YTE3IDE3IDAgMCAxIDExIDExYy43IDIgLjggNi41LjMgOC44YTQ1IDQ1IDAgMCAxLTMuNSA3LjVsLTUuOCAxMC4xLTMuOCA2LjgtNC4yIDcuNS01LjIgOS4xLTMuNyA2LjZjLTEuNyAzLjItMiAzIDcuNSAzLjEgOS4zIDAgOC40LjUgMTEuMS00LjVsNC4yLTcuNCA4LjctMTZhNzcgNzcgMCAwIDAgOS4zLTE5LjJBMzMgMzMgMCAwIDAgMTI0LjQgNzBhNzIgNzIgMCAwIDAtMjIuNC0uNyIvPjwvZz48L3N2Zz4K";

export type BnbAttestationServiceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** BNB Attestation Service, brand colour #ED6C44. */
export function BnbAttestationServiceLogo({ size = 48, alt = "BNB Attestation Service", style, ...props }: BnbAttestationServiceLogoProps) {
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

export default BnbAttestationServiceLogo;
