import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DiagnosticVisit } from './DiagnosticVisit.js';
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

export namespace DiagnosticReading {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'loggedAt'
    | 'measuredValue'
    | 'readingId'
    | 'safetyConcern'
    | 'unitOfMeasure'
    | 'updatedAt'
    | 'validationDigest'
    | 'visitId';

  export interface Links {
    readonly visitRecord: $SingleLinkAccessor<DiagnosticVisit>;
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
     *   display name: 'LoggedAt'
     */
    readonly loggedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredValue'
     */
    readonly measuredValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReadingId'
     */
    readonly readingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SafetyConcern'
     */
    readonly safetyConcern: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitOfMeasure'
     */
    readonly unitOfMeasure: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DiagnosticReading, DiagnosticReading.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiagnosticReading.Props = keyof DiagnosticReading.Props,
  > = $Osdk.Instance<DiagnosticReading, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiagnosticReading.Props = keyof DiagnosticReading.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DiagnosticReading extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DiagnosticReading';
  primaryKeyApiName: 'readingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DiagnosticReading.ObjectSet;
    props: DiagnosticReading.Props;
    linksType: DiagnosticReading.Links;
    strictProps: DiagnosticReading.StrictProps;
    requiredProps: 'readingId';
    apiName: 'DiagnosticReading';
    description: 'A single diagnostic data point logged by an inspection robot or technician during a visit.';
    displayName: 'Diagnostic Reading';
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
      visitRecord: $ObjectMetadata.Link<DiagnosticVisit, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'readingId';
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
       *   display name: 'LoggedAt'
       */
      loggedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredValue'
       */
      measuredValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReadingId'
       */
      readingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafetyConcern'
       */
      safetyConcern: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitOfMeasure'
       */
      unitOfMeasure: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.DiagnosticReading';
    status: 'ACTIVE';
    titleProperty: 'readingId';
    type: 'object';
    visibility: undefined;
  };
}

export const DiagnosticReading = {
  type: 'object',
  apiName: 'DiagnosticReading',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'readingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DiagnosticReading',
  },
} satisfies DiagnosticReading & { internalDoNotUseMetadata: { rid: string } } as DiagnosticReading;
