export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2410" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-241-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.steelworksadvisor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2410" as const;
export const ONTOLOGY_DISPLAY_NAME = "Steelworks Advisor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2410 steel-heat fabrication, casting quality screening, robot block-dispatch, and mill-cert issuance in a community steelworks." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/steelworks-advisor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HeatBatch": "entityId",
  "QualityScreening": "entityId",
  "MillCert": "entityId",
  "RobotBlockDispatch": "entityId",
  "FurnaceStation": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-heat-intake": {
    "objectType": "HeatBatch",
    "primaryKey": "entityId"
  },
  "perform-quality-screening": {
    "objectType": "QualityScreening",
    "primaryKey": "entityId"
  },
  "issue-mill-cert": {
    "objectType": "MillCert",
    "primaryKey": "entityId"
  },
  "dispatch-robot-block": {
    "objectType": "RobotBlockDispatch",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
