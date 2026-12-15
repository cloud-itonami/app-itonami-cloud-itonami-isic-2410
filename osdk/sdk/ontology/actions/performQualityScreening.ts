import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performQualityScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    inspectorId: {
      displayName: 'InspectorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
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
   * Initiates a casting or defect screening on a heat batch and records results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly screeningResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a casting or defect screening on a heat batch and records results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performQualityScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performQualityScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a casting or defect screening on a heat batch and records results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} defectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [inspectorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"string">} [screeningResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performQualityScreening extends ActionDefinition<performQualityScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performQualityScreening';
    description: 'Initiates a casting or defect screening on a heat batch and records results.';
    displayName: 'Perform Quality Screening';
    modifiedEntities: {
      QualityScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: performQualityScreening.ParamsDefinition;
    rid: 'ri.action.perform-quality-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-quality-screening';

    signatures: performQualityScreening.Signatures;
  };
  apiName: 'performQualityScreening';
  type: 'action';
  unsanitizedApiName: 'perform-quality-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const performQualityScreening: performQualityScreening = {
  apiName: 'performQualityScreening',
  type: 'action',
  unsanitizedApiName: 'perform-quality-screening',
  osdkMetadata: $osdkMetadata,
};
