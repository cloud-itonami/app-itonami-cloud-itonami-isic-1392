import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchFinishedGoodsShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    carrierName: {
      displayName: 'CarrierName';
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
    destinationAddress: {
      displayName: 'DestinationAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippedAt: {
      displayName: 'ShippedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalQuantity: {
      displayName: 'TotalQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    trackingNumber: {
      displayName: 'TrackingNumber';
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
  };

  /**
   * Create an outbound shipment record for finished made-up textile articles from a production batch.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly carrierName?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationAddress: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly shipmentId: ActionParam.PrimitiveType<'string'>;

    readonly shippedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly trackingNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create an outbound shipment record for finished made-up textile articles from a production batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchFinishedGoodsShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchFinishedGoodsShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create an outbound shipment record for finished made-up textile articles from a production batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} [carrierName]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationAddress
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} shipmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} shippedAt
 * @param {ActionParam.PrimitiveType<"integer">} totalQuantity
 * @param {ActionParam.PrimitiveType<"string">} [trackingNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchFinishedGoodsShipment extends ActionDefinition<dispatchFinishedGoodsShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchFinishedGoodsShipment';
    description: 'Create an outbound shipment record for finished made-up textile articles from a production batch.';
    displayName: 'Dispatch Finished Goods Shipment';
    modifiedEntities: {
      FinishedGoodsShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchFinishedGoodsShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-finished-goods-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-finished-goods-shipment';

    signatures: dispatchFinishedGoodsShipment.Signatures;
  };
  apiName: 'dispatchFinishedGoodsShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-finished-goods-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchFinishedGoodsShipment: dispatchFinishedGoodsShipment = {
  apiName: 'dispatchFinishedGoodsShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-finished-goods-shipment',
  osdkMetadata: $osdkMetadata,
};
