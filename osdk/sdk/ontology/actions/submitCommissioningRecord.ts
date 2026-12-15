import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitCommissioningRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerEntry: {
      displayName: 'AuditLedgerEntry';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    circuitId: {
      displayName: 'CircuitId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApproval: {
      displayName: 'GovernorApproval';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewerId: {
      displayName: 'ReviewerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit a commissioning record for an electrical circuit to the electrical install governor for approval review.
   */
  export interface Params {
    readonly auditLedgerEntry: ActionParam.PrimitiveType<'string'>;

    readonly circuitId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproval: ActionParam.PrimitiveType<'boolean'>;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly reviewerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a commissioning record for an electrical circuit to the electrical install governor for approval review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitCommissioningRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitCommissioningRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a commissioning record for an electrical circuit to the electrical install governor for approval review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditLedgerEntry
 * @param {ActionParam.PrimitiveType<"string">} [circuitId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} governorApproval
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"string">} [reviewerId]
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitCommissioningRecord extends ActionDefinition<submitCommissioningRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitCommissioningRecord';
    description: 'Submit a commissioning record for an electrical circuit to the electrical install governor for approval review.';
    displayName: 'Submit Commissioning Record';
    modifiedEntities: {
      CommissioningRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitCommissioningRecord.ParamsDefinition;
    rid: 'ri.action.submit-commissioning-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-commissioning-record';

    signatures: submitCommissioningRecord.Signatures;
  };
  apiName: 'submitCommissioningRecord';
  type: 'action';
  unsanitizedApiName: 'submit-commissioning-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitCommissioningRecord: submitCommissioningRecord = {
  apiName: 'submitCommissioningRecord',
  type: 'action',
  unsanitizedApiName: 'submit-commissioning-record',
  osdkMetadata: $osdkMetadata,
};
