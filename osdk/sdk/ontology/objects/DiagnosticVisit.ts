import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ElectricalCircuit } from './ElectricalCircuit.js';
import type { DiagnosticReading } from './DiagnosticReading.js';
import type { InspectionRobot } from './InspectionRobot.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DiagnosticVisit {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'robotAssigned'
    | 'robotId'
    | 'scheduledDate'
    | 'status'
    | 'technicianId'
    | 'updatedAt'
    | 'validationDigest'
    | 'visitId';

  export interface Links {
    readonly circuitRecords: ElectricalCircuit.ObjectSet;
    readonly readingRecords: DiagnosticReading.ObjectSet;
    readonly robotRecord: $SingleLinkAccessor<InspectionRobot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotAssigned'
     */
    readonly robotAssigned: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TechnicianId'
     */
    readonly technicianId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VisitId'
     */
    readonly visitId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DiagnosticVisit, DiagnosticVisit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiagnosticVisit.Props = keyof DiagnosticVisit.Props,
  > = $Osdk.Instance<DiagnosticVisit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiagnosticVisit.Props = keyof DiagnosticVisit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DiagnosticVisit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DiagnosticVisit';
  primaryKeyApiName: 'visitId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DiagnosticVisit.ObjectSet;
    props: DiagnosticVisit.Props;
    linksType: DiagnosticVisit.Links;
    strictProps: DiagnosticVisit.StrictProps;
    requiredProps: 'visitId';
    apiName: 'DiagnosticVisit';
    description: 'A scheduled field visit where an inspection robot or electrician performs panel or charger fault detection at a customer site.';
    displayName: 'Diagnostic Visit';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      circuitRecords: $ObjectMetadata.Link<ElectricalCircuit, true>;
      readingRecords: $ObjectMetadata.Link<DiagnosticReading, true>;
      robotRecord: $ObjectMetadata.Link<InspectionRobot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'visitId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotAssigned'
       */
      robotAssigned: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TechnicianId'
       */
      technicianId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VisitId'
       */
      visitId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.DiagnosticVisit';
    status: 'ACTIVE';
    titleProperty: 'visitId';
    type: 'object';
    visibility: undefined;
  };
}

export const DiagnosticVisit = {
  type: 'object',
  apiName: 'DiagnosticVisit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'visitId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DiagnosticVisit',
  },
} satisfies DiagnosticVisit & { internalDoNotUseMetadata: { rid: string } } as DiagnosticVisit;
