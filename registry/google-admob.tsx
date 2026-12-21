// Google AdMob logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+R29vZ2xlIEFkTW9iPC90aXRsZT48cmVjdCBmaWxsPSJub25lIiBoZWlnaHQ9IjE5MiIgd2lkdGg9IjE5MiIvPjxnPjxnPjxwYXRoIGQ9Ik05Miw4YzEuMjgtMC4yNiw1LjgsMC4wMSw3LDBjMzQuMjUtMC4yNyw4Mi4yNywyOC41OSw4NSw4NHY2OWMwLDEyLjQ1LTEwLjUxLDIzLTIzLDIzIGMtOSwwLTIxLTEyLjAzLTIxLTIzVjkyYy0xLjI3LTE4LjI2LTE2LjA4LTM4LjQ2LTQxLTQwYy0xLjU0LTAuMS01LjA0LTAuMjYtNywwIiBmaWxsPSIjRkJCQzA0Ii8+PGNpcmNsZSBjeD0iMTYyIiBjeT0iMTYyIiBmaWxsPSIjNDI4NUY0IiByPSIyMiIvPjxwYXRoIGQ9Ik05Myw1MmMxMi42LDAsMjMtOS42NCwyMy0yMlMxMDUuNiw4LDkzLDhjLTAuNTEsMC0wLjQ5LTAuMDMtMSwwQzUzLjc5LDkuMzMsOC40NSw0MS45Nyw4LDk2bDAsMCBjMCw1NC44Myw0OC4xNiw4Nyw4NCw4N2gxYzEyLjYsMCwyMy05LjY0LDIzLTIycy0xMC40LTIxLTIzLTIxYy0wLjA4LDAsMC4wOCwwLDAsMGMtMjEuNjYtMS41LTQyLjQ4LTIwLjg2LTQxLTQ3IGMwLDAtMC4wMiwwLjI5LDAsMEM1My4yNSw3Mi40OSw3MC44NSw1My4yOCw5Myw1MiIgZmlsbD0iI0VBNDMzNSIvPjwvZz48L2c+PC9zdmc+Cg==";

export type GoogleAdmobLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google AdMob, brand colour #EA4335. */
export function GoogleAdmobLogo({ size = 48, alt = "Google AdMob", style, ...props }: GoogleAdmobLogoProps) {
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

export default GoogleAdmobLogo;
