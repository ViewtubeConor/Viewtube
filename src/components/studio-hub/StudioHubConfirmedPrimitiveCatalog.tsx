import React from "react"

/**
 * TEMPORARY STUB.
 * Restore the full catalog with:
 *   git show 0ec51587e54cecb02e07374cfd689d9cf4ea17ca:src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx > src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx
 *   python3 scripts/restore-cpl-arrowvalue.py
 */
export const StudioHubConfirmedPrimitiveCatalog: React.FC = () => (
  <div className="vt-confirmed-catalog" data-vt-catalog-stub="true">
    <p>Confirmed Primitive Catalog is being restored from commit 0ec51587 + arrowValue state fix.</p>
  </div>
)

export default StudioHubConfirmedPrimitiveCatalog

export {
  classifyConfirmedCatalogItem,
  CONFIRMED_CATALOG_FAMILY_ORDER,
  CONFIRMED_CATALOG_FAMILY_META,
  CONFIRMED_CATALOG_MODULE_INVENTORY,
  CONFIRMED_CATALOG_REQUIRED_EXPORTS,
  isAllowedCombinedModuleTitle,
  classifyConfirmedCatalogTitle,
  familyIdToDisplayName,
} from "./confirmedCatalogTaxonomy"
