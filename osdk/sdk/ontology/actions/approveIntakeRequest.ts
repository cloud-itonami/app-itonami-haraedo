import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveIntakeRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citizenName: {
      displayName: 'CitizenName';
      multiplicity: false;
      nullable: false;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedVolumeCubicMeters: {
      displayName: 'EstimatedVolumeCubicMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemCount: {
      displayName: 'ItemCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    pickupAddress: {
      displayName: 'PickupAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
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
   * Approve a citizen's bulky-waste disposal request and mark it ready for dispatch.
   */
  export interface Params {
    readonly citizenName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedVolumeCubicMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemCount: ActionParam.PrimitiveType<'integer'>;

    readonly pickupAddress: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a citizen's bulky-waste disposal request and mark it ready for dispatch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveIntakeRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveIntakeRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a citizen's bulky-waste disposal request and mark it ready for dispatch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} citizenName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedVolumeCubicMeters]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"integer">} itemCount
 * @param {ActionParam.PrimitiveType<"string">} pickupAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveIntakeRequest extends ActionDefinition<approveIntakeRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveIntakeRequest';
    description: "Approve a citizen's bulky-waste disposal request and mark it ready for dispatch.";
    displayName: 'Approve Intake Request';
    modifiedEntities: {
      CitizenIntakeRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: approveIntakeRequest.ParamsDefinition;
    rid: 'ri.action.approve-intake-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-intake-request';

    signatures: approveIntakeRequest.Signatures;
  };
  apiName: 'approveIntakeRequest';
  type: 'action';
  unsanitizedApiName: 'approve-intake-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveIntakeRequest: approveIntakeRequest = {
  apiName: 'approveIntakeRequest',
  type: 'action',
  unsanitizedApiName: 'approve-intake-request',
  osdkMetadata: $osdkMetadata,
};
