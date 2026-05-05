import { describe, it, expect } from "vitest";
import { loadConfig } from "@/lib/config-loader";
import type { BusinessConfig } from "@/domain/types";

const validConfig: BusinessConfig = {
  businessName: "Test Pharmacy",
  tagline: "Test tagline",
  aboutText: "Test about text.",
  contact: {
    phone: "(734) 555-1234",
    address: {
      street: "123 Main St",
      city: "Westland",
      state: "MI",
      zip: "48185",
      googleMapsUrl: "https://maps.google.com/?q=123+Main+St",
      googleMapsEmbedSrc: "",
    },
  },
  hours: {
    regular: {
      monday: { open: "09:00", close: "18:00" },
    },
  },
  services: [
    {
      id: "test-service",
      name: "Test Service",
      category: "prescription",
      description: "A test service.",
      requiresPrescription: true,
      callToSchedule: false,
      highlightOnHome: true,
    },
  ],
  staff: [],
  faq: [],
  insurance: [],
  nearbyAreas: [],
  brand: {
    primaryColor: "#1a5276",
    accentColor: "#27ae60",
    logoPath: "/logo.svg",
  },
  seo: {
    metaTitle: "Test Pharmacy | Westland, MI",
    metaDescription: "A test pharmacy.",
  },
};

describe("loadConfig", () => {
  it("returns the config when valid", () => {
    expect(loadConfig(validConfig).businessName).toBe("Test Pharmacy");
  });

  it("throws when no service has highlightOnHome: true", () => {
    const config: BusinessConfig = {
      ...validConfig,
      services: [{ ...validConfig.services[0], highlightOnHome: false }],
    };
    expect(() => loadConfig(config)).toThrow(
      "at least one service must have highlightOnHome: true"
    );
  });

  it("throws when hours.regular has no open days", () => {
    const config: BusinessConfig = {
      ...validConfig,
      hours: { regular: { monday: "closed" } },
    };
    expect(() => loadConfig(config)).toThrow(
      "hours.regular must include at least one non-closed day"
    );
  });

  it("throws when hours.regular is empty", () => {
    const config: BusinessConfig = {
      ...validConfig,
      hours: { regular: {} },
    };
    expect(() => loadConfig(config)).toThrow(
      "hours.regular must include at least one non-closed day"
    );
  });

  it("throws when phone does not match (NNN) NNN-NNNN format", () => {
    const config: BusinessConfig = {
      ...validConfig,
      contact: { ...validConfig.contact, phone: "7345551234" },
    };
    expect(() => loadConfig(config)).toThrow(
      'phone must match "(NNN) NNN-NNNN"'
    );
  });

  it("throws when service ids are not unique", () => {
    const config: BusinessConfig = {
      ...validConfig,
      services: [
        validConfig.services[0],
        { ...validConfig.services[0], name: "Duplicate" },
      ],
    };
    expect(() => loadConfig(config)).toThrow("service ids must be unique");
  });

  it("throws when primaryColor is not a valid hex color", () => {
    const config: BusinessConfig = {
      ...validConfig,
      brand: { ...validConfig.brand, primaryColor: "blue" },
    };
    expect(() => loadConfig(config)).toThrow(
      "brand.primaryColor must be a valid CSS hex color"
    );
  });

  it("throws when accentColor is not a valid hex color", () => {
    const config: BusinessConfig = {
      ...validConfig,
      brand: { ...validConfig.brand, accentColor: "#ZZZZZZ" },
    };
    expect(() => loadConfig(config)).toThrow(
      "brand.accentColor must be a valid CSS hex color"
    );
  });

  it("accepts 3-digit hex colors", () => {
    const config: BusinessConfig = {
      ...validConfig,
      brand: { ...validConfig.brand, primaryColor: "#1af", accentColor: "#abc" },
    };
    expect(() => loadConfig(config)).not.toThrow();
  });
});
