import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueMillCert {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certGrade: {
      displayName: 'CertGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certId: {
      displayName: 'CertId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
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
    validityDays: {
      displayName: 'ValidityDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Finalizes and issues a mill certificate for a quality-certified steel batch.
   */
  export interface Params {
    readonly certGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly certId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validityDays?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and issues a mill certificate for a quality-certified steel batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueMillCert.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueMillCert.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and issues a mill certificate for a quality-certified steel batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [certGrade]
 * @param {ActionParam.PrimitiveType<"string">} certId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [validityDays]
 */
export interface issueMillCert extends ActionDefinition<issueMillCert.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueMillCert';
    description: 'Finalizes and issues a mill certificate for a quality-certified steel batch.';
    displayName: 'Issue Mill Certificate';
    modifiedEntities: {
      MillCert: {
        created: true;
        modified: false;
      };
    };
    parameters: issueMillCert.ParamsDefinition;
    rid: 'ri.action.issue-mill-cert';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-mill-cert';

    signatures: issueMillCert.Signatures;
  };
  apiName: 'issueMillCert';
  type: 'action';
  unsanitizedApiName: 'issue-mill-cert';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueMillCert: issueMillCert = {
  apiName: 'issueMillCert',
  type: 'action',
  unsanitizedApiName: 'issue-mill-cert',
  osdkMetadata: $osdkMetadata,
};
