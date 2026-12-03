// AWS IAM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBJZGVudGl0eSBhbmQgQWNjZXNzIE1hbmFnZW1lbnQgKElBTSk8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLWlhbS1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYmQwODE2Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmY1MjUyIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhd3MtaWFtLWEpIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDQuOCAxODguOGgxNjYuNFY2Ny4ySDQ0Ljh6TTIxNy42IDY0djEyOGEzLjIgMy4yIDAgMCAxLTMuMiAzLjJINDEuNmEzLjIgMy4yIDAgMCAxLTMuMi0zLjJWNjRhMy4yIDMuMiAwIDAgMSAzLjItMy4yaDE3Mi44YTMuMiAzLjIgMCAwIDEgMy4yIDMuMm0tNzYuOCA4OS42aDQ4di02LjRoLTQ4em00MS42LTE5LjJoMTZWMTI4aC0xNnptLTQxLjYgMGgyNS42VjEyOGgtMjUuNnptLTQ4IDEyLjhjMC0xLjc2My0xLjQzNC0zLjItMy4yLTMuMmEzLjIwMyAzLjIwMyAwIDAgMC0zLjIgMy4yYzAgMS43NjMgMS40MzQgMy4yIDMuMiAzLjJzMy4yLTEuNDM3IDMuMi0zLjJtNi40IDBjMCA0LjE2Ni0yLjY4NSA3LjY4My02LjQgOS4wMTF2Ni45ODloLTYuNHYtNi45OTJjLTMuNzE1LTEuMzI1LTYuNC00Ljg0Mi02LjQtOS4wMDggMC01LjI5MyA0LjMwNy05LjYgOS42LTkuNnM5LjYgNC4zMDcgOS42IDkuNm0tMzguNCAyNS41NzggNTcuNTguMDIyLjAwNy0xMi44SDEwNS42di02LjRoMTIuNzg3bC4wMDctOS42SDEwNS42di02LjRoMTIuNzk3bC4wMDMtOS41NzhMNjAuODIgMTI4em05LjYtNTEuMTc1IDM4LjQuMDE2Vjk5LjJjLjAwMy03LjM3LTguOTctMTMuODM0LTE5LjItMTMuODRoLS4wMTNjLTEwLjIxNCAwLTE5LjE3NCA2LjQ2Ny0xOS4xOCAxMy44NHptLTE2IDU0LjM3MS4wMi01MS4xNzRhMy4yIDMuMiAwIDAgMSAzLjItMy4ybDYuMzguMDAzLjAwNi0yMi40MDNjLjAwNy0xMS4xNjIgMTEuNDgyLTIwLjI0IDI1LjU4MS0yMC4yNGguMDEzYzE0LjExOC4wMDYgMjUuNjAzIDkuMDg4IDI1LjYgMjAuMjR2MjIuNDIybDYuNC4wMDRhMy4yIDMuMiAwIDAgMSAzLjIgMy4yTDEyNC43OCAxNzZhMy4yIDMuMiAwIDAgMS0zLjIgMy4ybC02My45OC0uMDI2YTMuMiAzLjIgMCAwIDEtMy4yLTMuMk0xOTIgMTE1LjJoNi40di02LjRIMTkyem0tNTEuMiAwSDE3NnYtNi40aC0zNS4yeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWlhbS1tb25vLWN1dCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgSWRlbnRpdHkgYW5kIEFjY2VzcyBNYW5hZ2VtZW50IChJQU0pPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImF3cy1pYW0tYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjEwMCUiIHkyPSIwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik00NC44IDE4OC44aDE2Ni40VjY3LjJINDQuOHpNMjE3LjYgNjR2MTI4YTMuMiAzLjIgMCAwIDEtMy4yIDMuMkg0MS42YTMuMiAzLjIgMCAwIDEtMy4yLTMuMlY2NGEzLjIgMy4yIDAgMCAxIDMuMi0zLjJoMTcyLjhhMy4yIDMuMiAwIDAgMSAzLjIgMy4ybS03Ni44IDg5LjZoNDh2LTYuNGgtNDh6bTQxLjYtMTkuMmgxNlYxMjhoLTE2em0tNDEuNiAwaDI1LjZWMTI4aC0yNS42em0tNDggMTIuOGMwLTEuNzYzLTEuNDM0LTMuMi0zLjItMy4yYTMuMjAzIDMuMjAzIDAgMCAwLTMuMiAzLjJjMCAxLjc2MyAxLjQzNCAzLjIgMy4yIDMuMnMzLjItMS40MzcgMy4yLTMuMm02LjQgMGMwIDQuMTY2LTIuNjg1IDcuNjgzLTYuNCA5LjAxMXY2Ljk4OWgtNi40di02Ljk5MmMtMy43MTUtMS4zMjUtNi40LTQuODQyLTYuNC05LjAwOCAwLTUuMjkzIDQuMzA3LTkuNiA5LjYtOS42czkuNiA0LjMwNyA5LjYgOS42bS0zOC40IDI1LjU3OCA1Ny41OC4wMjIuMDA3LTEyLjhIMTA1LjZ2LTYuNGgxMi43ODdsLjAwNy05LjZIMTA1LjZ2LTYuNGgxMi43OTdsLjAwMy05LjU3OEw2MC44MiAxMjh6bTkuNi01MS4xNzUgMzguNC4wMTZWOTkuMmMuMDAzLTcuMzctOC45Ny0xMy44MzQtMTkuMi0xMy44NGgtLjAxM2MtMTAuMjE0IDAtMTkuMTc0IDYuNDY3LTE5LjE4IDEzLjg0em0tMTYgNTQuMzcxLjAyLTUxLjE3NGEzLjIgMy4yIDAgMCAxIDMuMi0zLjJsNi4zOC4wMDMuMDA2LTIyLjQwM2MuMDA3LTExLjE2MiAxMS40ODItMjAuMjQgMjUuNTgxLTIwLjI0aC4wMTNjMTQuMTE4LjAwNiAyNS42MDMgOS4wODggMjUuNiAyMC4yNHYyMi40MjJsNi40LjAwNGEzLjIgMy4yIDAgMCAxIDMuMiAzLjJMMTI0Ljc4IDE3NmEzLjIgMy4yIDAgMCAxLTMuMiAzLjJsLTYzLjk4LS4wMjZhMy4yIDMuMiAwIDAgMS0zLjItMy4yTTE5MiAxMTUuMmg2LjR2LTYuNEgxOTJ6bS01MS4yIDBIMTc2di02LjRoLTM1LjJ6Ii8+PC9nPjwvbWFzaz48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIGZpbGw9ImN1cnJlbnRDb2xvciIgbWFzaz0idXJsKCNhd3MtaWFtLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
