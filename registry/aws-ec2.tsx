// AWS EC2 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBFbGFzdGljIENvbXB1dGUgQ2xvdWQgKEVDMik8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLWVjMi1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYzg1MTFiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjkwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhd3MtZWMyLWEpIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODYuNCAxNjkuNmg4MHYtODBoLTgwem04Ni40LTgwaDEyLjhWOTZoLTEyLjh2MTIuOGgxMi44djYuNGgtMTIuOHY5LjZoMTIuOHY2LjRoLTEyLjhWMTQ0aDEyLjh2Ni40aC0xMi44djEyLjhoMTIuOHY2LjRoLTEyLjh2LjQzNWE1Ljk3IDUuOTcgMCAwIDEtNS45NjUgNS45NjVoLS40MzV2MTIuOEgxNjBWMTc2aC0xMi44djEyLjhoLTYuNFYxNzZoLTkuNnYxMi44aC02LjRWMTc2SDExMnYxMi44aC02LjRWMTc2SDkyLjh2MTIuOGgtNi40VjE3NmgtLjQzNUE1Ljk3IDUuOTcgMCAwIDEgODAgMTcwLjAzNXYtLjQzNWgtOS42di02LjRIODB2LTEyLjhoLTkuNlYxNDRIODB2LTEyLjhoLTkuNnYtNi40SDgwdi05LjZoLTkuNnYtNi40SDgwVjk2aC05LjZ2LTYuNEg4MHYtLjQzNWE1Ljk3IDUuOTcgMCAwIDEgNS45NjUtNS45NjVoLjQzNVY3MC40aDYuNHYxMi44aDEyLjhWNzAuNGg2LjR2MTIuOGgxMi44VjcwLjRoNi40djEyLjhoOS42VjcwLjRoNi40djEyLjhIMTYwVjcwLjRoNi40djEyLjhoLjQzNWE1Ljk3IDUuOTcgMCAwIDEgNS45NjUgNS45NjV6bS00MS42IDEyMS4yMDNhLjQuNCAwIDAgMS0uMzk3LjM5N0g0NS4xOTdhLjQuNCAwIDAgMS0uMzk3LS4zOTd2LTg1LjYwNmEuNC40IDAgMCAxIC4zOTctLjM5N0g2NHYtNi40SDQ1LjE5N2E2LjgwNSA2LjgwNSAwIDAgMC02Ljc5NyA2Ljc5N3Y4NS42MDZhNi44MDUgNi44MDUgMCAwIDAgNi43OTcgNi43OTdoODUuNjA2YTYuODA1IDYuODA1IDAgMCAwIDYuNzk3LTYuNzk3VjE5NS4yaC02LjR6bTg2LjQtMTY1LjYwNnY4NS42MDZhNi44MDUgNi44MDUgMCAwIDEtNi43OTcgNi43OTdIMTkydi02LjRoMTguODAzYS40LjQgMCAwIDAgLjM5Ny0uMzk3VjQ1LjE5N2EuNC40IDAgMCAwLS4zOTctLjM5N2gtODUuNjA2YS40LjQgMCAwIDAtLjM5Ny4zOTdWNjRoLTYuNFY0NS4xOTdhNi44MDUgNi44MDUgMCAwIDEgNi43OTctNi43OTdoODUuNjA2YTYuODA1IDYuODA1IDAgMCAxIDYuNzk3IDYuNzk3Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWVjMi1tb25vLWN1dCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgRWxhc3RpYyBDb21wdXRlIENsb3VkIChFQzIpPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImF3cy1lYzItYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjEwMCUiIHkyPSIwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik04Ni40IDE2OS42aDgwdi04MGgtODB6bTg2LjQtODBoMTIuOFY5NmgtMTIuOHYxMi44aDEyLjh2Ni40aC0xMi44djkuNmgxMi44djYuNGgtMTIuOFYxNDRoMTIuOHY2LjRoLTEyLjh2MTIuOGgxMi44djYuNGgtMTIuOHYuNDM1YTUuOTcgNS45NyAwIDAgMS01Ljk2NSA1Ljk2NWgtLjQzNXYxMi44SDE2MFYxNzZoLTEyLjh2MTIuOGgtNi40VjE3NmgtOS42djEyLjhoLTYuNFYxNzZIMTEydjEyLjhoLTYuNFYxNzZIOTIuOHYxMi44aC02LjRWMTc2aC0uNDM1QTUuOTcgNS45NyAwIDAgMSA4MCAxNzAuMDM1di0uNDM1aC05LjZ2LTYuNEg4MHYtMTIuOGgtOS42VjE0NEg4MHYtMTIuOGgtOS42di02LjRIODB2LTkuNmgtOS42di02LjRIODBWOTZoLTkuNnYtNi40SDgwdi0uNDM1YTUuOTcgNS45NyAwIDAgMSA1Ljk2NS01Ljk2NWguNDM1VjcwLjRoNi40djEyLjhoMTIuOFY3MC40aDYuNHYxMi44aDEyLjhWNzAuNGg2LjR2MTIuOGg5LjZWNzAuNGg2LjR2MTIuOEgxNjBWNzAuNGg2LjR2MTIuOGguNDM1YTUuOTcgNS45NyAwIDAgMSA1Ljk2NSA1Ljk2NXptLTQxLjYgMTIxLjIwM2EuNC40IDAgMCAxLS4zOTcuMzk3SDQ1LjE5N2EuNC40IDAgMCAxLS4zOTctLjM5N3YtODUuNjA2YS40LjQgMCAwIDEgLjM5Ny0uMzk3SDY0di02LjRINDUuMTk3YTYuODA1IDYuODA1IDAgMCAwLTYuNzk3IDYuNzk3djg1LjYwNmE2LjgwNSA2LjgwNSAwIDAgMCA2Ljc5NyA2Ljc5N2g4NS42MDZhNi44MDUgNi44MDUgMCAwIDAgNi43OTctNi43OTdWMTk1LjJoLTYuNHptODYuNC0xNjUuNjA2djg1LjYwNmE2LjgwNSA2LjgwNSAwIDAgMS02Ljc5NyA2Ljc5N0gxOTJ2LTYuNGgxOC44MDNhLjQuNCAwIDAgMCAuMzk3LS4zOTdWNDUuMTk3YS40LjQgMCAwIDAtLjM5Ny0uMzk3aC04NS42MDZhLjQuNCAwIDAgMC0uMzk3LjM5N1Y2NGgtNi40VjQ1LjE5N2E2LjgwNSA2LjgwNSAwIDAgMSA2Ljc5Ny02Ljc5N2g4NS42MDZhNi44MDUgNi44MDUgMCAwIDEgNi43OTcgNi43OTciLz48L2c+PC9tYXNrPjwvZGVmcz48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgZmlsbD0iY3VycmVudENvbG9yIiBtYXNrPSJ1cmwoI2F3cy1lYzItbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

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
