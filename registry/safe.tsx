// Safe logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAuNjkgMC44MSAyNDkuMTIgMjQ5LjEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InNhZmUtZzAiIHgxPSIxMDQuMSIgeDI9Ii04MC44IiB5MT0iLTg3LjQiIHkyPSI2Ny44IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNTBlNGU3Ii8+PHN0b3Agb2Zmc2V0PSIuMiIgc3RvcC1jb2xvcj0iIzNmZWJjYiIvPjxzdG9wIG9mZnNldD0iLjQiIHN0b3AtY29sb3I9IiMzMGYyYjIiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjMjRmNzllIi8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzFhZmI4ZCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzEzZmU4MiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNS4yNSIgY3k9IjEyNS4zOCIgcj0iMTI0LjU2IiBmaWxsPSJ1cmwoI3NhZmUtZzApIi8+PHBhdGggZmlsbD0iIzEyMTMxMiIgZD0iTTE5NC45MiAxMjUuMzJoLTE2Ljk2Yy01LjA2IDAtOS4xNyA0LjIzLTkuMTcgOS40NnYyNS4zN2MwIDUuMjMtNC4xIDkuNDYtOS4xNyA5LjQ2SDkyLjE0YTkuMyA5LjMgMCAwIDAtOS4xOCA5LjQ1djE3LjQ5YTkuMyA5LjMgMCAwIDAgOS4xOCA5LjQ1aDcxLjM5YzUuMDYgMCA5LjEtNC4yMyA5LjEtOS40NXYtMTQuMDNjMC01LjIyIDQuMTEtOC45MyA5LjE4LTguOTNoMTMuMTFjNS4wNyAwIDkuMTctNC4yMyA5LjE3LTkuNDV2LTI5LjQ3YzAtNS4yMy00LjEtOS4zNS05LjE3LTkuMzVNODIuOTYgOTAuNTljMC01LjIzIDQuMS05LjQ2IDkuMTctOS40Nmg2Ny40NGM1LjA3IDAgOS4xNy00LjIzIDkuMTctOS40NVY1NC4xOWMwLTUuMjItNC4xLTkuNDUtOS4xNy05LjQ1SDg4LjIyYy01LjA2IDAtOS4xNyA0LjIzLTkuMTcgOS40NXYxMy40OGMwIDUuMjItNC4xIDkuNDUtOS4xNyA5LjQ1SDU2LjgzYTkuMyA5LjMgMCAwIDAtOS4xOCA5LjQ1djI5LjVhOS4xNSA5LjE1IDAgMCAwIDkuMiA5LjI1SDczLjhjNS4wNiAwIDkuMTctNC4yMyA5LjE3LTkuNDV6bTM0Ljk0IDE2LjM1aDE2LjI5YzUuMyAwIDkuNjIgNC40NSA5LjYyIDkuOTJ2MTYuOGMwIDUuNDYtNC4zMiA5LjktOS42MiA5LjloLTE2LjNjLTUuMyAwLTkuNjEtNC40NC05LjYxLTkuOXYtMTYuOGMwLTUuNDggNC4zLTkuOTIgOS42MS05LjkyIi8+PC9zdmc+Cg==";

export type SafeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Safe, brand colour #1FF995. */
export function SafeLogo({ size = 48, alt = "Safe", style, ...props }: SafeLogoProps) {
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

export default SafeLogo;
