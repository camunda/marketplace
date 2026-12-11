import {
  requiredVersion,
  selfHosted,
  assetUrl,
  saasTemplateUrls,
  hasSourceFiles,
  isSolutionAccelerator,
  type Listing,
} from './data';

const siteUrl = (path: string) => new URL(path, import.meta.env.SITE).toString();

/** "bpmn:StartEvent" -> "startEvent" (marketplace-api filter value shape). */
export const bpmnValue = (s: string) => {
  const name = s.replace('bpmn:', '');
  return name.charAt(0).toLowerCase() + name.slice(1);
};

export function connectorListEntry(l: Listing) {
  return {
    id: String(l.id),
    name: l.name,
    description: l.description,
    creatorName: l.creatorName ?? null,
    documentationUrl: siteUrl(`/listings/${l.slug}/`),
    iconUrl: assetUrl(l, l.icon) ? siteUrl(assetUrl(l, l.icon)!) : null,
    requiredCamundaVersion: requiredVersion(l),
    selfHosted: selfHosted(l),
  };
}

export function blueprintListEntry(l: Listing) {
  // Live contract (Jackson NON_ABSENT): requiredCamundaVersion is only
  // present when the listing declares compatible versions.
  const version = requiredVersion(l);
  return {
    id: String(l.id),
    name: l.name,
    overview: l.description,
    description: l.description,
    creatorName: l.creatorName ?? null,
    documentationUrl: siteUrl(`/listings/${l.slug}/`),
    iconUrl: assetUrl(l, l.icon) ? siteUrl(assetUrl(l, l.icon)!) : null,
    // Fall back to the icon when the listing has no gallery image.
    overviewImageUrl: (() => {
      const path = assetUrl(l, l.gallery[0]) ?? assetUrl(l, l.icon);
      return path ? siteUrl(path) : null;
    })(),
    ...(version ? { requiredCamundaVersion: version } : {}),
    cta: saasTemplateUrls(l).length ? { iconRef: 'CloudDownload' } : null,
  };
}

/** Use cases that only the website's filters use. They are not part of the legacy API. */
const MIGRATION_PATH_USE_CASES = ['Migrating Camunda 7 to 8', 'Migrating Others to Camunda 8'];

/** Facet fields consumed by njs/filter.js (CONNECTOR_FACETS). */
export function connectorFacets(l: Listing) {
  return {
    connectorTypes: l.connectorTypes,
    runtimes: l.runtimes,
    creatorType: l.creatorType ?? null,
    compatibleVersions: l.compatibleVersions,
    bpmnTypes: l.bpmnTypes.map(bpmnValue),
  };
}

/** Facet fields consumed by njs/filter.js (BLUEPRINT_FACETS + hasSourceFiles). */
export function blueprintFacets(l: Listing) {
  return {
    // The live API matches use cases by AppDirect attribute id; its filter
    // values differ from the tag spelling ("Microservices" -> "microservice").
    useCases: l.useCases
      .filter((u) => !MIGRATION_PATH_USE_CASES.includes(u))
      .map((u) =>
        u.toLowerCase() === 'microservices orchestration' ? 'microservice orchestration' : u,
      ),
    // The API filter calls solution accelerators "solutions". The former
    // category Solution Accelerators still marks them for older listings.
    categories: [
      ...l.categories,
      ...(isSolutionAccelerator(l) || l.categories.includes('Solution Accelerators')
        ? ['solutions']
        : []),
    ],
    industries: [
      ...l.industries.map((i) =>
        i.toLowerCase() === 'supply chain & logistics' ? 'supply chain and logistics' : i,
      ),
      // Rule: an empty industries list means "any industry".
      // Accepted deviation from the live API: the Java service only matches
      // "Any" against the explicit AppDirect tag, so untagged products match
      // no industry filter there.
      ...(l.industries.length === 0 ? ['any'] : []),
    ],
    creatorType: l.creatorType ?? null,
    compatibleVersions: l.compatibleVersions,
    hasSourceFiles: hasSourceFiles(l),
  };
}
