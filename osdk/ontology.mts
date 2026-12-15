import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1392 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single production run of made-up textile articles (bedding, curtains, towels, table linens) on a cutting/sewing/hemming/quilting line.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productCategory: str(),
    fabricInputQuantity: int(),
    outputQuantity: int(),
    qualityGrade: str(),
    defectRate: dbl(),
    startedAt: ts(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentAsset = defineObject({
  apiName: "EquipmentAsset",
  displayName: "Equipment Asset",
  pluralDisplayName: "Equipment Assets",
  description: "A cutting, sewing, hemming, or quilting line machine used in made-up textile articles production.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentType: str(),
    lineAssignment: str(),
    lastMaintenanceAt: ts(),
    operationalStatus: str(),
    safetyCertified: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A scheduled or completed maintenance event for a piece of production-line equipment.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    scheduledAt: ts(),
    completedAt: ts(),
    maintenanceType: str(),
    technicianId: str(),
    notes: str(),
    equipmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityDefectConcern = defineObject({
  apiName: "QualityDefectConcern",
  displayName: "Quality Defect Concern",
  pluralDisplayName: "Quality Defect Concerns",
  description: "A flagged concern about a quality defect or equipment-safety issue observed during production.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    severity: str(),
    defectDescription: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedGoodsShipment = defineObject({
  apiName: "FinishedGoodsShipment",
  displayName: "Finished Goods Shipment",
  pluralDisplayName: "Finished Goods Shipments",
  description: "An outbound shipment of finished made-up textile articles from the plant.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationAddress: str(),
    totalQuantity: int(),
    shippedAt: ts(),
    carrierName: str(),
    trackingNumber: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantOperator = defineObject({
  apiName: "PlantOperator",
  displayName: "Plant Operator",
  pluralDisplayName: "Plant Operators",
  description: "A qualified human operator responsible for coordinating plant operations and maintaining operating records.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    certificationLevel: str(),
    activeSince: ts(),
    isOnShift: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedOnEquipment = defineLink({
  apiName: "batchProducedOnEquipment",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentAsset,
    metadata: {
      apiName: "equipmentUsed",
      displayName: "equipmentUsed",
      pluralDisplayName: "equipmentUsed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkEquipmentMaintainedBySchedule = defineLink({
  apiName: "equipmentMaintainedBySchedule",
  one: {
    object: objEquipmentAsset,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "maintainedEquipment",
      displayName: "maintainedEquipment",
      pluralDisplayName: "maintainedEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "equipmentId",
});

export const linkBatchHasQualityConcern = defineLink({
  apiName: "batchHasQualityConcern",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "qualityConcerns",
      displayName: "qualityConcerns",
      pluralDisplayName: "qualityConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityDefectConcern,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchShippedAsGoods = defineLink({
  apiName: "batchShippedAsGoods",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedGoodsShipment,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkOperatorCoordinatesBatch = defineLink({
  apiName: "operatorCoordinatesBatch",
  one: {
    object: objPlantOperator,
    metadata: {
      apiName: "coordinatedBatches",
      displayName: "coordinatedBatches",
      pluralDisplayName: "coordinatedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "coordinatingOperator",
      displayName: "coordinatingOperator",
      pluralDisplayName: "coordinatingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Record a new production batch with cutting/sewing/hemming/quilting output-quality data including quality grade and defect-rate readings.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productCategory: reqStr(),
    fabricInputQuantity: reqInt(),
    outputQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Create or update a maintenance schedule entry for a piece of production-line equipment.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    scheduledAt: reqTs(),
    completedAt: reqTs(),
    maintenanceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagQualityDefectConcern = defineCreateObjectAction({
  objectType: objQualityDefectConcern,
  apiName: "flag-quality-defect-concern",
  displayName: "Flag Quality Defect Concern",
  description: "Raise a new quality-defect or equipment-safety concern flag against a production batch.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severity: reqStr(),
    defectDescription: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchFinishedGoodsShipment = defineCreateObjectAction({
  objectType: objFinishedGoodsShipment,
  apiName: "dispatch-finished-goods-shipment",
  displayName: "Dispatch Finished Goods Shipment",
  description: "Create an outbound shipment record for finished made-up textile articles from a production batch.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationAddress: reqStr(),
    totalQuantity: reqInt(),
    shippedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveDefectConcern = defineCreateObjectAction({
  objectType: objQualityDefectConcern,
  apiName: "resolve-defect-concern",
  displayName: "Resolve Defect Concern",
  description: "Mark a quality defect concern as resolved with a resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severity: reqStr(),
    defectDescription: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyEquipmentSafety = defineCreateObjectAction({
  objectType: objEquipmentAsset,
  apiName: "certify-equipment-safety",
  displayName: "Certify Equipment Safety",
  description: "Update the safety certification status of a production-line equipment asset.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    equipmentType: reqStr(),
    lineAssignment: reqStr(),
    lastMaintenanceAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
