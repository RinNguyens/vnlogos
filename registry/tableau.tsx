// Tableau logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MSI+PHBhdGggZmlsbD0iIzcwOTlhNiIgZD0iTTEyMy45MyAxMS42djExLjYzaC0yMC44MnY3LjU4aDIwLjgydjIzLjE4aDguMTRWMzAuODFoMjEuMzR2LTcuNThoLTIxLjM0VjBoLTguMTR6Ii8+PHBhdGggZmlsbD0iI2ViOTEyYyIgZD0iTTU1Ljg4IDQxLjEydjE2LjlIMjQuMzd2MTAuNmgzMS41MnYzNC4zaDExLjY4di0zNC4zaDMxLjk5di0xMC42SDY3LjU3di0zMy44SDU1Ljg4eiIvPjxwYXRoIGZpbGw9IiM1OTg3OWIiIGQ9Ik0xODcuOTUgNDEuMTJ2MTYuOWgtMzEuNTF2MTEuMTFoMzEuNTF2MzMuNzloMTIuMTZWNjkuMTNoMzEuNTJWNTguMDFIMjAwLjFWMjQuMjNoLTEyLjE2eiIvPjxwYXRoIGZpbGw9IiNlODc2MmMiIGQ9Ik0xMjAuOSA5OC42NnYxOC45M0g4NS44NHYxNC4xaDM1LjA2djM3Ljg1aDE0LjJWMTMxLjdoMzUuMDZ2LTE0LjFIMTM1LjFWNzkuNzNoLTE0LjJ6Ii8+PHBhdGggZmlsbD0iIzViNjU5MSIgZD0iTTIyNC4wMSAxMDguMjJ2MTEuODhoLTIxLjM0djkuNkgyMjR2MjMuN2gxMC42NXYtMjMuN0gyNTZ2LTkuNmgtMjEuMzRWOTYuMzlIMjI0eiIvPjxwYXRoIGZpbGw9IiM3MDk5YTYiIGQ9Ik0yMC44MiAxMDkuMjZ2MTEuMzZIMHY4LjA0aDIwLjgydjIyLjcyaDguMTR2LTIyLjcybDIxLjM0LS43NnYtNy4yOEgyOC45NlY5Ny45aC04LjE0eiIvPjxwYXRoIGZpbGw9IiNjNzIwMzUiIGQ9Ik01NS44OCAxNjIuNzN2MTYuOUgyNC4zN3YxMS4xMWgzMS41MnYzMy43OWgxMi4xNnYtMzMuNzloMzEuNTF2LTExLjEySDY4LjA1di0zMy43OEg1NS44OXoiLz48cGF0aCBmaWxsPSIjMWY0NDdlIiBkPSJNMTg3Ljk1IDE2Mi43M3YxNi45aC0zMS41MXYxMC42aDMxLjUxdjM0LjNoMTIuMTZ2LTM0LjNoMzEuNTJ2LTEwLjZIMjAwLjF2LTMzLjhoLTEyLjE2eiIvPjxwYXRoIGZpbGw9IiM1YjY1OTEiIGQ9Ik0xMjIuOTQgMjA1LjY1djExLjgzSDEwMS42djkuNmgyMS4zNHYyMy43MWgxMC42NHYtMjMuN2gyMS4zNHYtOS42MWgtMjEuMzR2LTIzLjdoLTEwLjY0eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MSI+PHBhdGggZmlsbD0iIzcwOTlhNiIgZD0iTTEyMy45MyAxMS42djExLjYzaC0yMC44MnY3LjU4aDIwLjgydjIzLjE4aDguMTRWMzAuODFoMjEuMzR2LTcuNThoLTIxLjM0VjBoLTguMTR6Ii8+PHBhdGggZmlsbD0iI2ViOTEyYyIgZD0iTTU1Ljg4IDQxLjEydjE2LjlIMjQuMzd2MTAuNmgzMS41MnYzNC4zaDExLjY4di0zNC4zaDMxLjk5di0xMC42SDY3LjU3di0zMy44SDU1Ljg4eiIvPjxwYXRoIGZpbGw9IiM1OTg3OWIiIGQ9Ik0xODcuOTUgNDEuMTJ2MTYuOWgtMzEuNTF2MTEuMTFoMzEuNTF2MzMuNzloMTIuMTZWNjkuMTNoMzEuNTJWNTguMDFIMjAwLjFWMjQuMjNoLTEyLjE2eiIvPjxwYXRoIGZpbGw9IiNlODc2MmMiIGQ9Ik0xMjAuOSA5OC42NnYxOC45M0g4NS44NHYxNC4xaDM1LjA2djM3Ljg1aDE0LjJWMTMxLjdoMzUuMDZ2LTE0LjFIMTM1LjFWNzkuNzNoLTE0LjJ6Ii8+PHBhdGggZmlsbD0iIzViNjU5MSIgZD0iTTIyNC4wMSAxMDguMjJ2MTEuODhoLTIxLjM0djkuNkgyMjR2MjMuN2gxMC42NXYtMjMuN0gyNTZ2LTkuNmgtMjEuMzRWOTYuMzlIMjI0eiIvPjxwYXRoIGZpbGw9IiM3MDk5YTYiIGQ9Ik0yMC44MiAxMDkuMjZ2MTEuMzZIMHY4LjA0aDIwLjgydjIyLjcyaDguMTR2LTIyLjcybDIxLjM0LS43NnYtNy4yOEgyOC45NlY5Ny45aC04LjE0eiIvPjxwYXRoIGZpbGw9IiNjNzIwMzUiIGQ9Ik01NS44OCAxNjIuNzN2MTYuOUgyNC4zN3YxMS4xMWgzMS41MnYzMy43OWgxMi4xNnYtMzMuNzloMzEuNTF2LTExLjEySDY4LjA1di0zMy43OEg1NS44OXoiLz48cGF0aCBmaWxsPSIjMmI1ZmFmIiBkPSJNMTg3Ljk1IDE2Mi43M3YxNi45aC0zMS41MXYxMC42aDMxLjUxdjM0LjNoMTIuMTZ2LTM0LjNoMzEuNTJ2LTEwLjZIMjAwLjF2LTMzLjhoLTEyLjE2eiIvPjxwYXRoIGZpbGw9IiM1YjY1OTEiIGQ9Ik0xMjIuOTQgMjA1LjY1djExLjgzSDEwMS42djkuNmgyMS4zNHYyMy43MWgxMC42NHYtMjMuN2gyMS4zNHYtOS42MWgtMjEuMzR2LTIzLjdoLTEwLjY0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTIzLjkzIDExLjZ2MTEuNjNoLTIwLjgydjcuNThoMjAuODJ2MjMuMThoOC4xNFYzMC44MWgyMS4zNHYtNy41OGgtMjEuMzRWMGgtOC4xNHpNNTUuODggNDEuMTF2MTYuOUgyNC4zN3YxMC42aDMxLjUydjM0LjNoMTEuNjh2LTM0LjNoMzEuOTl2LTEwLjZINjcuNTd2LTMzLjhINTUuODh6bTEzMi4wNyAwdjE2LjloLTMxLjUxdjExLjExaDMxLjUxdjMzLjc5aDEyLjE2VjY5LjEzaDMxLjUyVjU4LjAxSDIwMC4xVjI0LjIzaC0xMi4xNnpNMTIwLjkgOTguNjZ2MTguOTNIODUuODR2MTQuMWgzNS4wNnYzNy44NWgxNC4yVjEzMS43aDM1LjA2di0xNC4xSDEzNS4xVjc5LjczaC0xNC4yem0xMDMuMTEgOS41NnYxMS44OGgtMjEuMzR2OS42SDIyNHYyMy43aDEwLjY1di0yMy43SDI1NnYtOS42aC0yMS4zNFY5Ni4zOUgyMjR6bS0yMDMuMTkgMS4wNHYxMS4zNkgwdjguMDRoMjAuODJ2MjIuNzJoOC4xNHYtMjIuNzJsMjEuMzQtLjc2di03LjI4SDI4Ljk2Vjk3LjloLTguMTR6bTM1LjA2IDUzLjQ3djE2LjlIMjQuMzd2MTEuMTFoMzEuNTJ2MzMuNzloMTIuMTZ2LTMzLjc5aDMxLjUxdi0xMS4xMkg2OC4wNXYtMzMuNzhINTUuODl6bTEzMi4wNyAwdjE2LjloLTMxLjUxdjEwLjZoMzEuNTF2MzQuM2gxMi4xNnYtMzQuM2gzMS41MnYtMTAuNkgyMDAuMXYtMzMuOGgtMTIuMTZ6bS02NS4wMSA0Mi45MnYxMS44M2gtMjEuMzV2OS42aDIxLjM0djIzLjcxaDEwLjY1di0yMy43aDIxLjM0di05LjYxaC0yMS4zNHYtMjMuN2gtMTAuNjR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TableauLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Tableau, brand colour #7099A6. */
export function TableauLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Tableau", style, ...props }: TableauLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default TableauLogo;
