// AWS EC2 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBFbGFzdGljIENvbXB1dGUgQ2xvdWQgKEVDMik8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLWVjMi1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYzg1MTFiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjkwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhd3MtZWMyLWEpIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODYuNCAxNjkuNmg4MHYtODBoLTgwem04Ni40LTgwaDEyLjhWOTZoLTEyLjh2MTIuOGgxMi44djYuNGgtMTIuOHY5LjZoMTIuOHY2LjRoLTEyLjhWMTQ0aDEyLjh2Ni40aC0xMi44djEyLjhoMTIuOHY2LjRoLTEyLjh2LjRhNiA2IDAgMCAxLTYgNmgtLjR2MTIuOEgxNjBWMTc2aC0xMi44djEyLjhoLTYuNFYxNzZoLTkuNnYxMi44aC02LjRWMTc2SDExMnYxMi44aC02LjRWMTc2SDkyLjh2MTIuOGgtNi40VjE3Nkg4NmE2IDYgMCAwIDEtNi02di0uNGgtOS42di02LjRIODB2LTEyLjhoLTkuNlYxNDRIODB2LTEyLjhoLTkuNnYtNi40SDgwdi05LjZoLTkuNnYtNi40SDgwVjk2aC05LjZ2LTYuNEg4MHYtLjRhNiA2IDAgMCAxIDYtNmguNFY3MC40aDYuNHYxMi44aDEyLjhWNzAuNGg2LjR2MTIuOGgxMi44VjcwLjRoNi40djEyLjhoOS42VjcwLjRoNi40djEyLjhIMTYwVjcwLjRoNi40djEyLjhoLjRhNiA2IDAgMCAxIDYgNnptLTQxLjYgMTIxLjJhLjQuNCAwIDAgMS0uNC40SDQ1LjJhLjQuNCAwIDAgMS0uNC0uNHYtODUuNmEuNC40IDAgMCAxIC40LS40SDY0di02LjRINDUuMmE3IDcgMCAwIDAtNi44IDYuOHY4NS42YTcgNyAwIDAgMCA2LjggNi44aDg1LjZhNyA3IDAgMCAwIDYuOC02Ljh2LTE1LjZoLTYuNHptODYuNC0xNjUuNnY4NS42YTcgNyAwIDAgMS02LjggNi44SDE5MnYtNi40aDE4LjhhLjQuNCAwIDAgMCAuNC0uNFY0NS4yYS40LjQgMCAwIDAtLjQtLjRoLTg1LjZhLjQuNCAwIDAgMC0uNC40VjY0aC02LjRWNDUuMmE3IDcgMCAwIDEgNi44LTYuOGg4NS42YTcgNyAwIDAgMSA2LjggNi44Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWVjMi1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgRWxhc3RpYyBDb21wdXRlIENsb3VkIChFQzIpPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNODYuNCAxNjkuNmg4MHYtODBoLTgwem04Ni40LTgwaDEyLjhWOTZoLTEyLjh2MTIuOGgxMi44djYuNGgtMTIuOHY5LjZoMTIuOHY2LjRoLTEyLjhWMTQ0aDEyLjh2Ni40aC0xMi44djEyLjhoMTIuOHY2LjRoLTEyLjh2LjRhNiA2IDAgMCAxLTYgNmgtLjR2MTIuOEgxNjBWMTc2aC0xMi44djEyLjhoLTYuNFYxNzZoLTkuNnYxMi44aC02LjRWMTc2SDExMnYxMi44aC02LjRWMTc2SDkyLjh2MTIuOGgtNi40VjE3Nkg4NmE2IDYgMCAwIDEtNi02di0uNGgtOS42di02LjRIODB2LTEyLjhoLTkuNlYxNDRIODB2LTEyLjhoLTkuNnYtNi40SDgwdi05LjZoLTkuNnYtNi40SDgwVjk2aC05LjZ2LTYuNEg4MHYtLjRhNiA2IDAgMCAxIDYtNmguNFY3MC40aDYuNHYxMi44aDEyLjhWNzAuNGg2LjR2MTIuOGgxMi44VjcwLjRoNi40djEyLjhoOS42VjcwLjRoNi40djEyLjhIMTYwVjcwLjRoNi40djEyLjhoLjRhNiA2IDAgMCAxIDYgNnptLTQxLjYgMTIxLjJhLjQuNCAwIDAgMS0uNC40SDQ1LjJhLjQuNCAwIDAgMS0uNC0uNHYtODUuNmEuNC40IDAgMCAxIC40LS40SDY0di02LjRINDUuMmE3IDcgMCAwIDAtNi44IDYuOHY4NS42YTcgNyAwIDAgMCA2LjggNi44aDg1LjZhNyA3IDAgMCAwIDYuOC02Ljh2LTE1LjZoLTYuNHptODYuNC0xNjUuNnY4NS42YTcgNyAwIDAgMS02LjggNi44SDE5MnYtNi40aDE4LjhhLjQuNCAwIDAgMCAuNC0uNFY0NS4yYS40LjQgMCAwIDAtLjQtLjRoLTg1LjZhLjQuNCAwIDAgMC0uNC40VjY0aC02LjRWNDUuMmE3IDcgMCAwIDEgNi44LTYuOGg4NS42YTcgNyAwIDAgMSA2LjggNi44Ii8+PC9nPjwvbWFzaz48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAwaDI1NnYyNTZIMHoiIG1hc2s9InVybCgjYXdzLWVjMi1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type AwsEc2LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS EC2, brand colour #C8511B. */
export function AwsEc2Logo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS EC2", style, ...props }: AwsEc2LogoProps) {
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

export default AwsEc2Logo;
