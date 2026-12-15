import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ElectricalCircuit } from './ElectricalCircuit.js';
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

export namespace CommissioningRecord {
  export type PropertyKeys =
    | 'auditLedgerEntry'
    | 'circuitId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproval'
    | 'recordId'
    | 'reviewerId'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly circuitRecord: $SingleLinkAccessor<ElectricalCircuit>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditLedgerEntry'
     */
    readonly auditLedgerEntry: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CircuitId'
     */
    readonly circuitId: $PropType['string'] | undefined;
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
     *   display name: 'GovernorApproval'
     */
    readonly governorApproval: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordId'
     */
    readonly recordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReviewerId'
     */
    readonly reviewerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CommissioningRecord, CommissioningRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommissioningRecord.Props = keyof CommissioningRecord.Props,
  > = $Osdk.Instance<CommissioningRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommissioningRecord.Props = keyof CommissioningRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CommissioningRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CommissioningRecord';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CommissioningRecord.ObjectSet;
    props: CommissioningRecord.Props;
    linksType: CommissioningRecord.Links;
    strictProps: CommissioningRecord.StrictProps;
    requiredProps: 'recordId';
    apiName: 'CommissioningRecord';
    description: 'An auditable record of the commissioning process for an electrical circuit, coordinated by the install-and-diagnostics operator.';
    displayName: 'Commissioning Record';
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
      circuitRecord: $ObjectMetadata.Link<ElectricalCircuit, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'recordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditLedgerEntry'
       */
      auditLedgerEntry: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CircuitId'
       */
      circuitId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernorApproval'
       */
      governorApproval: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordId'
       */
      recordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewerId'
       */
      reviewerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.CommissioningRecord';
    status: 'ACTIVE';
    titleProperty: 'recordId';
    type: 'object';
    visibility: undefined;
  };
}

export const CommissioningRecord = {
  type: 'object',
  apiName: 'CommissioningRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CommissioningRecord',
  },
} satisfies CommissioningRecord & { internalDoNotUseMetadata: { rid: string } } as CommissioningRecord;
