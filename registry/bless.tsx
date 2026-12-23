// Bless logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjguNSA4Ljc1IDIzNC4yNSAyMzQuMjUiPjxwYXRoIGQ9Ik0xMjQuNTQgMTI0LjcgODQuOSA4NS4xOGEuMS4xIDAgMCAwLS4xIDBMNDUuMTUgMTI0LjdhLjEuMSAwIDAgMCAwIC4xbDM5LjY1IDM5LjVxLjA0LjA0LjEgMGwzOS42NC0zOS41MWEuMS4xIDAgMCAwIDAtLjFtODAuOTYgNzguMjctMzkuNjMtMzkuNTJhLjEuMSAwIDAgMC0uMSAwbC0zOS42NSAzOS41MmEuMS4xIDAgMCAwIDAgLjFsMzkuNjQgMzkuNTJxLjA2LjAzLjEgMGwzOS42NS0zOS41MmEuMS4xIDAgMCAwIDAtLjFNODQuODYgMTczLjE0YTMyLjMgMzIuMyAwIDAgMC0zMi4zNyAzMi4yNyAzMi4zIDMyLjMgMCAwIDAgMzIuMzYgMzIuMjdoLjAxYTMyLjMgMzIuMyAwIDAgMCAzMi4zNy0zMi4yNnYtLjAxYTMyLjMgMzIuMyAwIDAgMC0zMi4zNy0zMi4yN20wLTE2My44OGEzMi4zIDMyLjMgMCAwIDAtMzIuMzcgMzIuMjZ2LjAxQTMyLjMgMzIuMyAwIDAgMCA4NC44NSA3My44aC4wMWEzMi4zIDMyLjMgMCAwIDAgMzIuMzctMzIuMjd2LS4wMUEzMi4zIDMyLjMgMCAwIDAgODQuODYgOS4yNm04MC45NCA4MC44MWEzMi4zIDMyLjMgMCAwIDAtMzIuMzcgMzIuMjcgMzIuMyAzMi4zIDAgMCAwIDMyLjM3IDMyLjI3aC4wMWEzMi4zIDMyLjMgMCAwIDAgMzIuMzctMzIuMjZ2LS4wMWEzMi4zIDMyLjMgMCAwIDAtMzIuMzctMzIuMjciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjguNSA4Ljc1IDIzNC4yNSAyMzQuMjUiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEyNC41NCAxMjQuNyA4NC45IDg1LjE4YS4xLjEgMCAwIDAtLjEgMEw0NS4xNSAxMjQuN2EuMS4xIDAgMCAwIDAgLjFsMzkuNjUgMzkuNXEuMDQuMDQuMSAwbDM5LjY0LTM5LjUxYS4xLjEgMCAwIDAgMC0uMW04MC45NiA3OC4yNy0zOS42My0zOS41MmEuMS4xIDAgMCAwLS4xIDBsLTM5LjY1IDM5LjUyYS4xLjEgMCAwIDAgMCAuMWwzOS42NCAzOS41MnEuMDYuMDMuMSAwbDM5LjY1LTM5LjUyYS4xLjEgMCAwIDAgMC0uMU04NC44NiAxNzMuMTRhMzIuMyAzMi4zIDAgMCAwLTMyLjM3IDMyLjI3IDMyLjMgMzIuMyAwIDAgMCAzMi4zNiAzMi4yN2guMDFhMzIuMyAzMi4zIDAgMCAwIDMyLjM3LTMyLjI2di0uMDFhMzIuMyAzMi4zIDAgMCAwLTMyLjM3LTMyLjI3bTAtMTYzLjg4YTMyLjMgMzIuMyAwIDAgMC0zMi4zNyAzMi4yNnYuMDFBMzIuMyAzMi4zIDAgMCAwIDg0Ljg1IDczLjhoLjAxYTMyLjMgMzIuMyAwIDAgMCAzMi4zNy0zMi4yN3YtLjAxQTMyLjMgMzIuMyAwIDAgMCA4NC44NiA5LjI2bTgwLjk0IDgwLjgxYTMyLjMgMzIuMyAwIDAgMC0zMi4zNyAzMi4yNyAzMi4zIDMyLjMgMCAwIDAgMzIuMzcgMzIuMjdoLjAxYTMyLjMgMzIuMyAwIDAgMCAzMi4zNy0zMi4yNnYtLjAxYTMyLjMgMzIuMyAwIDAgMC0zMi4zNy0zMi4yNyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BlessLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bless, brand colour #000000. */
export function BlessLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bless", style, ...props }: BlessLogoProps) {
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

export default BlessLogo;
