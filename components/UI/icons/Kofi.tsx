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
      <path d="M3 6h14v6a6 6 0 0 1 -6 6h-2a6 6 0 0 1 -6 -6v-6z" />
      <path d="M17 8h1.5a2.5 2.5 0 0 1 0 5h-1.5" />
      <path d="M10 14.8l-2.6 -2.5a1.8 1.8 0 0 1 2.6 -2.5a1.8 1.8 0 0 1 2.6 2.5z" />
    </svg>
  );
}

export default KofiIcon;

