export const REPO_FULL_NAME = "cloud-itonami/app-itonami-haraedo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-haraedo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.haraedobulkwaste" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHaraedo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Haraedo Bulky-Waste Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for citizen bulky-waste disposal intake, operator logistics (dispatch, routing, assignment), and worldwide processing-facility registry." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/haraedo-bulk-waste-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CitizenIntakeRequest": "entityId",
  "ProcessingFacility": "entityId",
  "DispatchOrder": "entityId",
  "CollectionRoute": "entityId",
  "OperatorAssignment": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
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
  "register-facility": {
    "objectType": "ProcessingFacility",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
