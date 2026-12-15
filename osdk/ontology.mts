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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2410 under ADR-2608130100 and ADR-0093.",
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

export const objHeatBatch = defineObject({
  apiName: "HeatBatch",
  displayName: "Heat Batch",
  pluralDisplayName: "Heat Batchs",
  description: "A single steel heat intake record tracking raw iron input through the smelting process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    heatId: str(),
    intakeTimestamp: ts(),
    ironGrade: str(),
    massTonnes: dbl(),
    furnaceId: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityScreening = defineObject({
  apiName: "QualityScreening",
  displayName: "Quality Screening",
  pluralDisplayName: "Quality Screenings",
  description: "A casting or quality-defect screening record associated with a heat batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningId: str(),
    screeningTimestamp: ts(),
    defectCount: int(),
    screeningResult: str(),
    inspectorId: str(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMillCert = defineObject({
  apiName: "MillCert",
  displayName: "Mill Certificate",
  pluralDisplayName: "Mill Certificates",
  description: "A mill-cert issuance record finalizing a qualified steel batch for downstream use.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certId: str(),
    issuedTimestamp: ts(),
    jurisdiction: str(),
    certGrade: str(),
    validityDays: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotBlockDispatch = defineObject({
  apiName: "RobotBlockDispatch",
  displayName: "Robot Block Dispatch",
  pluralDisplayName: "Robot Block Dispatchs",
  description: "A robot block-dispatch record coordinating automated material handling in the steelworks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchId: str(),
    dispatchTimestamp: ts(),
    robotId: str(),
    targetZone: str(),
    payloadTonnes: dbl(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFurnaceStation = defineObject({
  apiName: "FurnaceStation",
  displayName: "Furnace Station",
  pluralDisplayName: "Furnace Stations",
  description: "A physical furnace station in the steelworks where heats are processed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationId: str(),
    capacityTonnes: dbl(),
    lastMaintenance: ts(),
    operationalStatus: str(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording governance decisions and state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    recordedTimestamp: ts(),
    actorId: str(),
    actionType: str(),
    governorVerdict: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHeatBatchHasQualityScreening = defineLink({
  apiName: "heatBatchHasQualityScreening",
  one: {
    object: objHeatBatch,
    metadata: {
      apiName: "qualityScreenings",
      displayName: "qualityScreenings",
      pluralDisplayName: "qualityScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityScreening,
    metadata: {
      apiName: "heatBatch",
      displayName: "heatBatch",
      pluralDisplayName: "heatBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQualityScreeningYieldsMillCert = defineLink({
  apiName: "qualityScreeningYieldsMillCert",
  one: {
    object: objQualityScreening,
    metadata: {
      apiName: "millCerts",
      displayName: "millCerts",
      pluralDisplayName: "millCerts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMillCert,
    metadata: {
      apiName: "qualityScreening",
      displayName: "qualityScreening",
      pluralDisplayName: "qualityScreening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHeatBatchProcessedAtFurnace = defineLink({
  apiName: "heatBatchProcessedAtFurnace",
  one: {
    object: objHeatBatch,
    metadata: {
      apiName: "furnaceStations",
      displayName: "furnaceStations",
      pluralDisplayName: "furnaceStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFurnaceStation,
    metadata: {
      apiName: "heatBatch",
      displayName: "heatBatch",
      pluralDisplayName: "heatBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotBlockDispatchHandlesHeatBatch = defineLink({
  apiName: "robotBlockDispatchHandlesHeatBatch",
  one: {
    object: objRobotBlockDispatch,
    metadata: {
      apiName: "heatBatches",
      displayName: "heatBatches",
      pluralDisplayName: "heatBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHeatBatch,
    metadata: {
      apiName: "robotBlockDispatch",
      displayName: "robotBlockDispatch",
      pluralDisplayName: "robotBlockDispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerEntryRecordsAction = defineLink({
  apiName: "auditLedgerEntryRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "millCerts",
      displayName: "millCerts",
      pluralDisplayName: "millCerts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMillCert,
    metadata: {
      apiName: "auditLedgerEntry",
      displayName: "auditLedgerEntry",
      pluralDisplayName: "auditLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterHeatIntake = defineCreateObjectAction({
  objectType: objHeatBatch,
  apiName: "register-heat-intake",
  displayName: "Register Heat Intake",
  description: "Registers a new raw iron heat batch into the steelworks pipeline for smelting.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    heatId: reqStr(),
    intakeTimestamp: reqTs(),
    ironGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformQualityScreening = defineCreateObjectAction({
  objectType: objQualityScreening,
  apiName: "perform-quality-screening",
  displayName: "Perform Quality Screening",
  description: "Initiates a casting or defect screening on a heat batch and records results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningId: reqStr(),
    screeningTimestamp: reqTs(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueMillCert = defineCreateObjectAction({
  objectType: objMillCert,
  apiName: "issue-mill-cert",
  displayName: "Issue Mill Certificate",
  description: "Finalizes and issues a mill certificate for a quality-certified steel batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certId: reqStr(),
    issuedTimestamp: reqTs(),
    jurisdiction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotBlock = defineCreateObjectAction({
  objectType: objRobotBlockDispatch,
  apiName: "dispatch-robot-block",
  displayName: "Dispatch Robot Block",
  description: "Schedules and dispatches a robot unit to transport steel blocks within the facility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchId: reqStr(),
    dispatchTimestamp: reqTs(),
    robotId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable governance audit entry to the ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    recordedTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
