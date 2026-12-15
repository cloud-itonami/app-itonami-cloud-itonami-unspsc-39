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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-unspsc-39 under ADR-2608130100 and ADR-0093.",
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

export const objDiagnosticVisit = defineObject({
  apiName: "DiagnosticVisit",
  displayName: "Diagnostic Visit",
  pluralDisplayName: "Diagnostic Visits",
  description: "A scheduled field visit where an inspection robot or electrician performs panel or charger fault detection at a customer site.",
  primaryKeyPropertyApiName: "visitId",
  titlePropertyApiName: "visitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    visitId: str(),
    scheduledDate: ts(),
    status: str(),
    robotAssigned: bool(),
    technicianId: str(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objElectricalCircuit = defineObject({
  apiName: "ElectricalCircuit",
  displayName: "Electrical Circuit",
  pluralDisplayName: "Electrical Circuits",
  description: "An electrical circuit record representing a solar panel array, EV charger, or grid interconnection point under governance.",
  primaryKeyPropertyApiName: "circuitId",
  titlePropertyApiName: "circuitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    circuitId: str(),
    voltageRating: dbl(),
    commissioningStatus: str(),
    gridInterconnected: bool(),
    lastInspectionDate: ts(),
    visitId: str(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticReading = defineObject({
  apiName: "DiagnosticReading",
  displayName: "Diagnostic Reading",
  pluralDisplayName: "Diagnostic Readings",
  description: "A single diagnostic data point logged by an inspection robot or technician during a visit.",
  primaryKeyPropertyApiName: "readingId",
  titlePropertyApiName: "readingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    readingId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    safetyConcern: bool(),
    loggedAt: ts(),
    visitId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommissioningRecord = defineObject({
  apiName: "CommissioningRecord",
  displayName: "Commissioning Record",
  pluralDisplayName: "Commissioning Records",
  description: "An auditable record of the commissioning process for an electrical circuit, coordinated by the install-and-diagnostics operator.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    submittedAt: ts(),
    governorApproval: bool(),
    auditLedgerEntry: str(),
    reviewerId: str(),
    circuitId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionRobot = defineObject({
  apiName: "InspectionRobot",
  displayName: "Inspection Robot",
  pluralDisplayName: "Inspection Robots",
  description: "An autonomous inspection robot used for panel and charger fault detection under governor-gated control.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    model: str(),
    calibratedAt: ts(),
    active: bool(),
    batteryLevel: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustomerSite = defineObject({
  apiName: "CustomerSite",
  displayName: "Customer Site",
  pluralDisplayName: "Customer Sites",
  description: "A physical location where solar panel or EV-charging installation and diagnostics work is performed.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    address: str(),
    installationType: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVisitToCircuit = defineLink({
  apiName: "visitToCircuit",
  one: {
    object: objDiagnosticVisit,
    metadata: {
      apiName: "circuitRecords",
      displayName: "circuitRecords",
      pluralDisplayName: "circuitRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objElectricalCircuit,
    metadata: {
      apiName: "visitRecords",
      displayName: "visitRecords",
      pluralDisplayName: "visitRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "visitId",
});

export const linkVisitToReading = defineLink({
  apiName: "visitToReading",
  one: {
    object: objDiagnosticVisit,
    metadata: {
      apiName: "readingRecords",
      displayName: "readingRecords",
      pluralDisplayName: "readingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticReading,
    metadata: {
      apiName: "visitRecord",
      displayName: "visitRecord",
      pluralDisplayName: "visitRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "visitId",
});

export const linkCircuitToCommissioning = defineLink({
  apiName: "circuitToCommissioning",
  one: {
    object: objElectricalCircuit,
    metadata: {
      apiName: "commissioningRecords",
      displayName: "commissioningRecords",
      pluralDisplayName: "commissioningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommissioningRecord,
    metadata: {
      apiName: "circuitRecord",
      displayName: "circuitRecord",
      pluralDisplayName: "circuitRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "circuitId",
});

export const linkRobotToVisit = defineLink({
  apiName: "robotToVisit",
  one: {
    object: objInspectionRobot,
    metadata: {
      apiName: "visitRecords",
      displayName: "visitRecords",
      pluralDisplayName: "visitRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticVisit,
    metadata: {
      apiName: "robotRecord",
      displayName: "robotRecord",
      pluralDisplayName: "robotRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkSiteToCircuit = defineLink({
  apiName: "siteToCircuit",
  one: {
    object: objCustomerSite,
    metadata: {
      apiName: "circuitRecords",
      displayName: "circuitRecords",
      pluralDisplayName: "circuitRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objElectricalCircuit,
    metadata: {
      apiName: "siteRecord",
      displayName: "siteRecord",
      pluralDisplayName: "siteRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const actionLogDiagnosticReading = defineCreateObjectAction({
  objectType: objDiagnosticReading,
  apiName: "log-diagnostic-reading",
  displayName: "Log Diagnostic Reading",
  description: "Log a new diagnostic reading from an inspection robot or technician during an active visit, including safety-concern flagging.",
  status: "active",
  parameterConfiguration: {
    readingId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    safetyConcern: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleInstallVisit = defineCreateObjectAction({
  objectType: objDiagnosticVisit,
  apiName: "schedule-install-visit",
  displayName: "Schedule Install Visit",
  description: "Create and schedule a new diagnostic or install visit at a customer site, assigning an inspection robot or technician.",
  status: "active",
  parameterConfiguration: {
    visitId: reqStr(),
    scheduledDate: reqTs(),
    status: reqStr(),
    robotAssigned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitCommissioningRecord = defineCreateObjectAction({
  objectType: objCommissioningRecord,
  apiName: "submit-commissioning-record",
  displayName: "Submit Commissioning Record",
  description: "Submit a commissioning record for an electrical circuit to the electrical install governor for approval review.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    submittedAt: reqTs(),
    governorApproval: reqBool(),
    auditLedgerEntry: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objElectricalCircuit,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Flag a live-circuit or grid-interconnection safety concern on an electrical circuit requiring immediate attention.",
  status: "active",
  parameterConfiguration: {
    circuitId: reqStr(),
    voltageRating: reqDbl(),
    commissioningStatus: reqStr(),
    gridInterconnected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateInspectionRobot = defineCreateObjectAction({
  objectType: objInspectionRobot,
  apiName: "calibrate-inspection-robot",
  displayName: "Calibrate Inspection Robot",
  description: "Record a calibration event for an inspection robot, updating its calibration timestamp and operational status.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    model: reqStr(),
    calibratedAt: reqTs(),
    active: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
