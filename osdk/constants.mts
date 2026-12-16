export const REPO_FULL_NAME = "cloud-itonami/app-itonami-haraedo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-haraedo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.haraedobulkywaste" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHaraedo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Haraedo Bulky-Waste Disposal Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for citizen bulky-waste intake, operator dispatch logistics, and worldwide processing-facility registry management." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "haraedoBulkyWasteToRepositoryAnchor",
    "fromObject": "CitizenIntakeRequest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "haraedoBulkyWasteToCanonicalParent",
    "fromObject": "CitizenIntakeRequest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/haraedo-bulky-waste-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CitizenIntakeRequest": "entityId",
  "DispatchOrder": "entityId",
  "ProcessingFacility": "entityId",
  "CollectionRoute": "entityId",
  "OperatorAssignment": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-facility": {
    "objectType": "ProcessingFacility",
    "primaryKey": "entityId"
  },
  "approve-intake-request": {
    "objectType": "CitizenIntakeRequest",
    "primaryKey": "entityId"
  },
  "create-dispatch-order": {
    "objectType": "DispatchOrder",
    "primaryKey": "entityId"
  },
  "assign-operator": {
    "objectType": "OperatorAssignment",
    "primaryKey": "entityId"
  },
  "complete-dispatch": {
    "objectType": "DispatchOrder",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
