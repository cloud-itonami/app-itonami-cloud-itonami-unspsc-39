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

export namespace CustomerSite {
  export type PropertyKeys =
    | 'address'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'installationType'
    | 'registeredAt'
    | 'siteId'
    | 'siteName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly circuitRecords: ElectricalCircuit.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Address'
     */
    readonly address: $PropType['string'] | undefined;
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
     *   display name: 'InstallationType'
     */
    readonly installationType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SiteName'
     */
    readonly siteName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CustomerSite, CustomerSite.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustomerSite.Props = keyof CustomerSite.Props,
  > = $Osdk.Instance<CustomerSite, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustomerSite.Props = keyof CustomerSite.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CustomerSite extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CustomerSite';
  primaryKeyApiName: 'siteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CustomerSite.ObjectSet;
    props: CustomerSite.Props;
    linksType: CustomerSite.Links;
    strictProps: CustomerSite.StrictProps;
    requiredProps: 'siteId';
    apiName: 'CustomerSite';
    description: 'A physical location where solar panel or EV-charging installation and diagnostics work is performed.';
    displayName: 'Customer Site';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'siteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Address'
       */
      address: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InstallationType'
       */
      installationType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteName'
       */
      siteName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CustomerSite';
    status: 'ACTIVE';
    titleProperty: 'siteId';
    type: 'object';
    visibility: undefined;
  };
}

export const CustomerSite = {
  type: 'object',
  apiName: 'CustomerSite',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'siteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CustomerSite',
  },
} satisfies CustomerSite & { internalDoNotUseMetadata: { rid: string } } as CustomerSite;
