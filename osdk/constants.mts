export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1392" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-139-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.madeuptextilearticlesplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1392" as const;
export const ONTOLOGY_DISPLAY_NAME = "Made-Up Textile Articles Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 1392 made-up-textile-articles manufacturing plant operations coordination covering production batches, equipment maintenance, quality defects, and finished-goods shipments." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/made-up-textile-articles-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "EquipmentAsset": "equipmentId",
  "MaintenanceSchedule": "scheduleId",
  "QualityDefectConcern": "concernId",
  "FinishedGoodsShipment": "shipmentId",
  "PlantOperator": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "flag-quality-defect-concern": {
    "objectType": "QualityDefectConcern",
    "primaryKey": "concernId"
  },
  "dispatch-finished-goods-shipment": {
    "objectType": "FinishedGoodsShipment",
    "primaryKey": "shipmentId"
  },
  "resolve-defect-concern": {
    "objectType": "QualityDefectConcern",
    "primaryKey": "concernId"
  },
  "certify-equipment-safety": {
    "objectType": "EquipmentAsset",
    "primaryKey": "equipmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
