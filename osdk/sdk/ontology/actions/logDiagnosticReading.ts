import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logDiagnosticReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    readingId: {
      displayName: 'ReadingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    safetyConcern: {
      displayName: 'SafetyConcern';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    visitId: {
      displayName: 'VisitId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Log a new diagnostic reading from an inspection robot or technician during an active visit, including safety-concern flagging.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly readingId: ActionParam.PrimitiveType<'string'>;

    readonly safetyConcern: ActionParam.PrimitiveType<'boolean'>;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new diagnostic reading from an inspection robot or technician during an active visit, including safety-concern flagging.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logDiagnosticReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logDiagnosticReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new diagnostic reading from an inspection robot or technician during an active visit, including safety-concern flagging.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} readingId
 * @param {ActionParam.PrimitiveType<"boolean">} safetyConcern
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [visitId]
 */
export interface logDiagnosticReading extends ActionDefinition<logDiagnosticReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logDiagnosticReading';
    description: 'Log a new diagnostic reading from an inspection robot or technician during an active visit, including safety-concern flagging.';
    displayName: 'Log Diagnostic Reading';
    modifiedEntities: {
      DiagnosticReading: {
        created: true;
        modified: false;
      };
    };
    parameters: logDiagnosticReading.ParamsDefinition;
    rid: 'ri.action.log-diagnostic-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-diagnostic-reading';

    signatures: logDiagnosticReading.Signatures;
  };
  apiName: 'logDiagnosticReading';
  type: 'action';
  unsanitizedApiName: 'log-diagnostic-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const logDiagnosticReading: logDiagnosticReading = {
  apiName: 'logDiagnosticReading',
  type: 'action',
  unsanitizedApiName: 'log-diagnostic-reading',
  osdkMetadata: $osdkMetadata,
};
