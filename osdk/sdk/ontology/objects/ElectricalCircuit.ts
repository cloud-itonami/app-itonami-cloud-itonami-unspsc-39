import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DiagnosticVisit } from './DiagnosticVisit.js';
import type { CommissioningRecord } from './CommissioningRecord.js';
import type { CustomerSite } from './CustomerSite.js';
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

export namespace ElectricalCircuit {
  export type PropertyKeys =
    | 'circuitId'
    | 'commissioningStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'gridInterconnected'
    | 'lastInspectionDate'
    | 'siteId'
    | 'updatedAt'
    | 'validationDigest'
    | 'visitId'
    | 'voltageRating';

  export interface Links {
    readonly commissioningRecords: CommissioningRecord.ObjectSet;
    readonly siteRecord: $SingleLinkAccessor<CustomerSite>;
    readonly visitRecords: $SingleLinkAccessor<DiagnosticVisit>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CircuitId'
     */
    readonly circuitId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CommissioningStatus'
     */
    readonly commissioningStatus: $PropType['string'] | undefined;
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
     *   display name: 'GridInterconnected'
     */
    readonly gridInterconnected: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionDate'
     */
    readonly lastInspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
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
    readonly visitId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoltageRating'
     */
    readonly voltageRating: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ElectricalCircuit, ElectricalCircuit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ElectricalCircuit.Props = keyof ElectricalCircuit.Props,
  > = $Osdk.Instance<ElectricalCircuit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ElectricalCircuit.Props = keyof ElectricalCircuit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ElectricalCircuit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ElectricalCircuit';
  primaryKeyApiName: 'circuitId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ElectricalCircuit.ObjectSet;
    props: ElectricalCircuit.Props;
    linksType: ElectricalCircuit.Links;
    strictProps: ElectricalCircuit.StrictProps;
    requiredProps: 'circuitId';
    apiName: 'ElectricalCircuit';
    description: 'An electrical circuit record representing a solar panel array, EV charger, or grid interconnection point under governance.';
    displayName: 'Electrical Circuit';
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
      commissioningRecords: $ObjectMetadata.Link<CommissioningRecord, true>;
      siteRecord: $ObjectMetadata.Link<CustomerSite, false>;
      visitRecords: $ObjectMetadata.Link<DiagnosticVisit, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'circuitId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CircuitId'
       */
      circuitId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommissioningStatus'
       */
      commissioningStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GridInterconnected'
       */
      gridInterconnected: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionDate'
       */
      lastInspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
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
      visitId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoltageRating'
       */
      voltageRating: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ElectricalCircuit';
    status: 'ACTIVE';
    titleProperty: 'circuitId';
    type: 'object';
    visibility: undefined;
  };
}

export const ElectricalCircuit = {
  type: 'object',
  apiName: 'ElectricalCircuit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'circuitId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ElectricalCircuit',
  },
} satisfies ElectricalCircuit & { internalDoNotUseMetadata: { rid: string } } as ElectricalCircuit;
