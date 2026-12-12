// AWS IAM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBJZGVudGl0eSBhbmQgQWNjZXNzIE1hbmFnZW1lbnQgKElBTSk8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLWlhbS1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYmQwODE2Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmY1MjUyIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhd3MtaWFtLWEpIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDQuOCAxODguOGgxNjYuNFY2Ny4ySDQ0Ljh6TTIxNy42IDY0djEyOGEzLjIgMy4yIDAgMCAxLTMuMiAzLjJINDEuNmEzLjIgMy4yIDAgMCAxLTMuMi0zLjJWNjRhMy4yIDMuMiAwIDAgMSAzLjItMy4yaDE3Mi44YTMuMiAzLjIgMCAwIDEgMy4yIDMuMm0tNzYuOCA4OS42aDQ4di02LjRoLTQ4em00MS42LTE5LjJoMTZWMTI4aC0xNnptLTQxLjYgMGgyNS42VjEyOGgtMjUuNnptLTQ4IDEyLjhjMC0xLjc2My0xLjQzNC0zLjItMy4yLTMuMmEzLjIwMyAzLjIwMyAwIDAgMC0zLjIgMy4yYzAgMS43NjMgMS40MzQgMy4yIDMuMiAzLjJzMy4yLTEuNDM3IDMuMi0zLjJtNi40IDBjMCA0LjE2Ni0yLjY4NSA3LjY4My02LjQgOS4wMTF2Ni45ODloLTYuNHYtNi45OTJjLTMuNzE1LTEuMzI1LTYuNC00Ljg0Mi02LjQtOS4wMDggMC01LjI5MyA0LjMwNy05LjYgOS42LTkuNnM5LjYgNC4zMDcgOS42IDkuNm0tMzguNCAyNS41NzggNTcuNTguMDIyLjAwNy0xMi44SDEwNS42di02LjRoMTIuNzg3bC4wMDctOS42SDEwNS42di02LjRoMTIuNzk3bC4wMDMtOS41NzhMNjAuODIgMTI4em05LjYtNTEuMTc1IDM4LjQuMDE2Vjk5LjJjLjAwMy03LjM3LTguOTctMTMuODM0LTE5LjItMTMuODRoLS4wMTNjLTEwLjIxNCAwLTE5LjE3NCA2LjQ2Ny0xOS4xOCAxMy44NHptLTE2IDU0LjM3MS4wMi01MS4xNzRhMy4yIDMuMiAwIDAgMSAzLjItMy4ybDYuMzguMDAzLjAwNi0yMi40MDNjLjAwNy0xMS4xNjIgMTEuNDgyLTIwLjI0IDI1LjU4MS0yMC4yNGguMDEzYzE0LjExOC4wMDYgMjUuNjAzIDkuMDg4IDI1LjYgMjAuMjR2MjIuNDIybDYuNC4wMDRhMy4yIDMuMiAwIDAgMSAzLjIgMy4yTDEyNC43OCAxNzZhMy4yIDMuMiAwIDAgMS0zLjIgMy4ybC02My45OC0uMDI2YTMuMiAzLjIgMCAwIDEtMy4yLTMuMk0xOTIgMTE1LjJoNi40di02LjRIMTkyem0tNTEuMiAwSDE3NnYtNi40aC0zNS4yeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWlhbS1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgSWRlbnRpdHkgYW5kIEFjY2VzcyBNYW5hZ2VtZW50IChJQU0pPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNNDQuOCAxODguOGgxNjYuNFY2Ny4ySDQ0Ljh6TTIxNy42IDY0djEyOGEzLjIgMy4yIDAgMCAxLTMuMiAzLjJINDEuNmEzLjIgMy4yIDAgMCAxLTMuMi0zLjJWNjRhMy4yIDMuMiAwIDAgMSAzLjItMy4yaDE3Mi44YTMuMiAzLjIgMCAwIDEgMy4yIDMuMm0tNzYuOCA4OS42aDQ4di02LjRoLTQ4em00MS42LTE5LjJoMTZWMTI4aC0xNnptLTQxLjYgMGgyNS42VjEyOGgtMjUuNnptLTQ4IDEyLjhjMC0xLjc2My0xLjQzNC0zLjItMy4yLTMuMmEzLjIwMyAzLjIwMyAwIDAgMC0zLjIgMy4yYzAgMS43NjMgMS40MzQgMy4yIDMuMiAzLjJzMy4yLTEuNDM3IDMuMi0zLjJtNi40IDBjMCA0LjE2Ni0yLjY4NSA3LjY4My02LjQgOS4wMTF2Ni45ODloLTYuNHYtNi45OTJjLTMuNzE1LTEuMzI1LTYuNC00Ljg0Mi02LjQtOS4wMDggMC01LjI5MyA0LjMwNy05LjYgOS42LTkuNnM5LjYgNC4zMDcgOS42IDkuNm0tMzguNCAyNS41NzggNTcuNTguMDIyLjAwNy0xMi44SDEwNS42di02LjRoMTIuNzg3bC4wMDctOS42SDEwNS42di02LjRoMTIuNzk3bC4wMDMtOS41NzhMNjAuODIgMTI4em05LjYtNTEuMTc1IDM4LjQuMDE2Vjk5LjJjLjAwMy03LjM3LTguOTctMTMuODM0LTE5LjItMTMuODRoLS4wMTNjLTEwLjIxNCAwLTE5LjE3NCA2LjQ2Ny0xOS4xOCAxMy44NHptLTE2IDU0LjM3MS4wMi01MS4xNzRhMy4yIDMuMiAwIDAgMSAzLjItMy4ybDYuMzguMDAzLjAwNi0yMi40MDNjLjAwNy0xMS4xNjIgMTEuNDgyLTIwLjI0IDI1LjU4MS0yMC4yNGguMDEzYzE0LjExOC4wMDYgMjUuNjAzIDkuMDg4IDI1LjYgMjAuMjR2MjIuNDIybDYuNC4wMDRhMy4yIDMuMiAwIDAgMSAzLjIgMy4yTDEyNC43OCAxNzZhMy4yIDMuMiAwIDAgMS0zLjIgMy4ybC02My45OC0uMDI2YTMuMiAzLjIgMCAwIDEtMy4yLTMuMk0xOTIgMTE1LjJoNi40di02LjRIMTkyem0tNTEuMiAwSDE3NnYtNi40aC0zNS4yeiIvPjwvZz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI2F3cy1pYW0tbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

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
