import type { LanguageConfig } from "../types.js";

// JSON Schema files have no unique extension — *.schema.json files match the `.json`
// extension of jsonConfigConfig. Content-based reclassification is handled in
// LanguageRegistry.getForFileWithContent: JSON files whose content contains a
// `"$schema"` key are reclassified as JSON Schema.
export const jsonSchemaConfig = {
  id: "json-schema",
  displayName: "JSON Schema",
  extensions: [],
  concepts: ["types", "properties", "required fields", "$ref", "$defs", "allOf/anyOf/oneOf", "patterns", "validation"],
  filePatterns: {
    entryPoints: [],
    barrels: [],
    tests: [],
    config: [],
  },
} satisfies LanguageConfig;
