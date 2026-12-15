export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0892" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-089-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.peatextractionops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0892" as const;
export const ONTOLOGY_DISPLAY_NAME = "Peat Extraction Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.4 0892 peat-extraction site coordination, covering extraction records, operations scheduling, environmental concerns, and shipment logistics across milled and sod/block-" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/peat-extraction-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExtractionSite": "siteId",
  "ExtractionRecord": "recordId",
  "ExtractionOperation": "operationId",
  "EnvironmentalConcern": "concernId",
  "ShipmentOrder": "orderId",
  "GovernanceDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "log-extraction-record": {
    "objectType": "ExtractionRecord",
    "primaryKey": "recordId"
  },
  "schedule-extraction-operation": {
    "objectType": "ExtractionOperation",
    "primaryKey": "operationId"
  },
  "flag-environmental-concern": {
    "objectType": "EnvironmentalConcern",
    "primaryKey": "concernId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "orderId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "resolve-environmental-concern": {
    "objectType": "EnvironmentalConcern",
    "primaryKey": "concernId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
