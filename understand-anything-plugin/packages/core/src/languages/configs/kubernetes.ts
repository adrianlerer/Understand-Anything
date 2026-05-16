import type { LanguageConfig } from "../types.js";

// Kubernetes manifests are YAML files with no unique extension or filename.
// Content-based reclassification is handled in LanguageRegistry.getForFileWithContent:
// YAML files whose content contains `apiVersion:` and `kind:` fields are reclassified
// as Kubernetes. Files matched only by extension (.yaml/.yml) fall back to yamlConfig.
export const kubernetesConfig = {
  id: "kubernetes",
  displayName: "Kubernetes",
  extensions: [],
  concepts: ["deployments", "services", "pods", "configmaps", "secrets", "ingress", "volumes", "namespaces"],
  filePatterns: {
    entryPoints: [],
    barrels: [],
    tests: [],
    config: ["k8s/*.yaml", "kubernetes/*.yaml"],
  },
} satisfies LanguageConfig;
