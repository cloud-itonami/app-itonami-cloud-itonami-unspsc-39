import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateInspectionRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    batteryLevel: {
      displayName: 'BatteryLevel';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    calibratedAt: {
      displayName: 'CalibratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    model: {
      displayName: 'Model';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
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
  };

  /**
   * Record a calibration event for an inspection robot, updating its calibration timestamp and operational status.
   */
  export interface Params {
    readonly active: ActionParam.PrimitiveType<'boolean'>;

    readonly batteryLevel?: ActionParam.PrimitiveType<'double'> | null;

    readonly calibratedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly model: ActionParam.PrimitiveType<'string'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a calibration event for an inspection robot, updating its calibration timestamp and operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateInspectionRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateInspectionRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a calibration event for an inspection robot, updating its calibration timestamp and operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} active
 * @param {ActionParam.PrimitiveType<"double">} [batteryLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} calibratedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} model
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateInspectionRobot extends ActionDefinition<calibrateInspectionRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateInspectionRobot';
    description: 'Record a calibration event for an inspection robot, updating its calibration timestamp and operational status.';
    displayName: 'Calibrate Inspection Robot';
    modifiedEntities: {
      InspectionRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateInspectionRobot.ParamsDefinition;
    rid: 'ri.action.calibrate-inspection-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-inspection-robot';

    signatures: calibrateInspectionRobot.Signatures;
  };
  apiName: 'calibrateInspectionRobot';
  type: 'action';
  unsanitizedApiName: 'calibrate-inspection-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateInspectionRobot: calibrateInspectionRobot = {
  apiName: 'calibrateInspectionRobot',
  type: 'action',
  unsanitizedApiName: 'calibrate-inspection-robot',
  osdkMetadata: $osdkMetadata,
};
