import type React from "react";
import type { IconProps as TablerIconProps } from "@tabler/icons-react";
import { KofiIcon } from "./Kofi";

export type CustomIconComponent = React.ComponentType<TablerIconProps>;

/**
 * Registry of custom local icons.
 * Keys are lowercase for case-insensitive lookup via "FN:<IconName>".
 */
export const customIcons: Record<string, CustomIconComponent> = {
  kofi: KofiIcon,
};

export { KofiIcon };

