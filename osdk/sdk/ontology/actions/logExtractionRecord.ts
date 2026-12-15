import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logExtractionRecord {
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
    extractionDate: {
      displayName: 'ExtractionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    methodUsed: {
      displayName: 'MethodUsed';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    moistureContentPercent: {
      displayName: 'MoistureContentPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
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
    volumeCubicMeters: {
      displayName: 'VolumeCubicMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Create a new extraction record for a site, capturing volume, moisture, method, and operator details.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly methodUsed?: ActionParam.PrimitiveType<'string'> | null;

    readonly moistureContentPercent: ActionParam.PrimitiveType<'double'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeCubicMeters: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new extraction record for a site, capturing volume, moisture, method, and operator details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logExtractionRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logExtractionRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new extraction record for a site, capturing volume, moisture, method, and operator details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} extractionDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [methodUsed]
 * @param {ActionParam.PrimitiveType<"double">} moistureContentPercent
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} volumeCubicMeters
 */
export interface logExtractionRecord extends ActionDefinition<logExtractionRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logExtractionRecord';
    description: 'Create a new extraction record for a site, capturing volume, moisture, method, and operator details.';
    displayName: 'Log Extraction Record';
    modifiedEntities: {
      ExtractionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logExtractionRecord.ParamsDefinition;
    rid: 'ri.action.log-extraction-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-extraction-record';

    signatures: logExtractionRecord.Signatures;
  };
  apiName: 'logExtractionRecord';
  type: 'action';
  unsanitizedApiName: 'log-extraction-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logExtractionRecord: logExtractionRecord = {
  apiName: 'logExtractionRecord',
  type: 'action',
  unsanitizedApiName: 'log-extraction-record',
  osdkMetadata: $osdkMetadata,
};
