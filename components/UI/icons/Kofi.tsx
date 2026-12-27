import React from "react";
import type { IconProps as TablerIconProps } from "@tabler/icons-react";

/**
 * Monochrome Tabler-style Ko-fi brand icon (24x24 outline).
 * Inherits size, color, and stroke width from the shared Icon wrapper.
 */
export function KofiIcon({
  size = 24,
  color = "currentColor",
  stroke = 2,
  className,
  style,
  ...restProps
}: TablerIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      {...restProps}
    >
      <path d="M3 9.2c0 -2.4 1.4 -3.5 4.2 -3.6q3.3 -.2 7.3 0c1.9 .1 2.7 1.2 2.7 3.1v2.7c0 4.4 -2.9 7.2 -7.1 7.2c-4.4 0 -7.1 -2.9 -7.1 -7.4z" />
      <path d="M16.9 6.6c3.2 0 4.6 1.5 4.6 3.5s-1.5 3.4 -4.6 3.4" />
      <path d="M10.1 15l-2.8 -2.7a1.95 1.95 0 0 1 2.8 -2.6a1.95 1.95 0 0 1 2.8 2.6z" />
    </svg>
  );
}

export default KofiIcon;

