import React from "react"

/**
 * Temporary bootstrap stub while the full Confirmed Primitive Catalog is restored.
 */
export const StudioHubConfirmedPrimitiveCatalog: React.FC = () => (
  <div className="vt-confirmed-catalog" data-vt-catalog-stub="true">
    <p>Confirmed Primitive Catalog is being restored. Refresh after the restore commit lands.</p>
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
