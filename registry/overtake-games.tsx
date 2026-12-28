// Overtake Games logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgNjAwIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9Im92ZXJ0YWtlLWdhbWVzLWEiPjxzdG9wIG9mZnNldD0iLjUiIHN0b3AtY29sb3I9IiNBMDgwNTAiLz48c3RvcCBvZmZzZXQ9Ii43OCIgc3RvcC1jb2xvcj0iIzZCNTQzMiIgc3RvcC1vcGFjaXR5PSIuNiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzJBMjAxMiIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjYwMCIgaGVpZ2h0PSI2MDAiIHJ4PSIxMzEuMjUiIGZpbGw9IiMwMDAiLz48ZWxsaXBzZSBjeD0iMzAwIiBjeT0iMzI1IiByeD0iMzE4IiByeT0iMjI1IiBmaWxsPSJ1cmwoI292ZXJ0YWtlLWdhbWVzLWEpIi8+PGcgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjE3Ij48cGF0aCBmaWxsPSIjOTg2MjAwIiBkPSJNMTc3IDIwOEwyMzQgMjM2TDE4NSAzMDRMMTMxIDI2NFpNNDIzIDIwOEwzNjYgMjM2TDQxNSAzMDRMNDY5IDI2NFoiLz48cGF0aCBmaWxsPSIjRjdBNTFDIiBkPSJNNDYgMjM1TDc2IDIzMkwxODUgMzA0TDMwMCAxNjBMNDE1IDMwNEw1MjQgMjMyTDU1NCAyMzVMNDk5IDM5OUM0NjIgNDMxIDM4NSA0NDYgMzAwIDQ0NlMxMzggNDMxIDEwMSAzOTlaIi8+PC9nPjwvc3ZnPg==";

export type OvertakeGamesLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Overtake Games, brand colour #F7A51C. */
export function OvertakeGamesLogo({ size = 48, alt = "Overtake Games", style, ...props }: OvertakeGamesLogoProps) {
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

export default OvertakeGamesLogo;
