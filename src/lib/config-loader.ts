import type { BusinessConfig } from "@/domain/types";

const HEX_COLOR = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const PHONE_FORMAT = /^\(\d{3}\) \d{3}-\d{4}$/;

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(`[config] ${message}`);
}

export function loadConfig(config: BusinessConfig): BusinessConfig {
  const hasHighlighted = config.services.some((s) => s.highlightOnHome);
  assert(hasHighlighted, "at least one service must have highlightOnHome: true");

  const openDays = Object.values(config.hours.regular).filter(
    (v) => v !== "closed" && v !== undefined
  );
  assert(
    openDays.length > 0,
    "hours.regular must include at least one non-closed day"
  );

  assert(
    PHONE_FORMAT.test(config.contact.phone),
    'phone must match "(NNN) NNN-NNNN"'
  );

  const ids = config.services.map((s) => s.id);
  const uniqueIds = new Set(ids);
  assert(ids.length === uniqueIds.size, "service ids must be unique");

  assert(
    HEX_COLOR.test(config.brand.primaryColor),
    "brand.primaryColor must be a valid CSS hex color"
  );
  assert(
    HEX_COLOR.test(config.brand.accentColor),
    "brand.accentColor must be a valid CSS hex color"
  );

  return config;
}

// Singleton — validated once at module load time.
import rawConfig from "@business/config";
export const siteConfig = loadConfig(rawConfig);
