import type {
        IDataObject,
        IExecuteFunctions,
        INodeExecutionData,
        INodeType,
        INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionType, NodeOperationError } from 'n8n-workflow';

import { productFields, productOperations } from './ProductDescription';

export class Shopify implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Shopify',
                name: 'shopify',
                group: ['transform'],
                version: 1,
                subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
                description: 'Interact with the Shopify Admin REST API',
                defaults: {
                        name: 'Shopify',
                },
                inputs: [NodeConnectionType.Main],
                outputs: [NodeConnectionType.Main],
                usableAsTool: true,
                credentials: [
                        {
                                name: 'shopifyApi',
                                required: true,
                        },
                ],
                properties: [
                        {
                                displayName: 'Resource',
                                name: 'resource',
                                type: 'options',
                                noDataExpression: true,
                                options: [
                                        {
                                                name: 'Product',
                                                value: 'product',
                                        },
                                ],
                                default: 'product',
                        },
                        ...productOperations,
                        ...productFields,
                ],
        };

        async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
                const items = this.getInputData();
                const returnData: INodeExecutionData[] = [];

                const credentials = await this.getCredentials('shopifyApi');
                const rawShopDomain = (credentials.shopDomain as string) || '';
                const apiVersion = (credentials.apiVersion as string) || '2024-01';

                if (!rawShopDomain) {
                        throw new NodeOperationError(this.getNode(), 'Shop domain is required in the Shopify credentials.');
                }

                const sanitizedDomain = rawShopDomain
                        .replace(/^https?:\/\//, '')
                        .replace(/\/$/, '');

                if (!sanitizedDomain) {
                        throw new NodeOperationError(this.getNode(), 'Shop domain resolved to an empty value. Please check the credential.');
                }

                const baseURL = `https://${sanitizedDomain}`;

                const resource = this.getNodeParameter('resource', 0) as string;

                for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
                        try {
                                const operation = this.getNodeParameter('operation', itemIndex) as string;

                                if (resource === 'product') {
                                        if (operation === 'get') {
                                                const productId = this.getNodeParameter('productId', itemIndex) as string;
                                                const fields = this.getNodeParameter('fields', itemIndex, '') as string;

                                                const qs: IDataObject = {};

                                                if (fields) {
                                                        qs.fields = fields;
                                                }

                                                const response = (await this.helpers.requestWithAuthentication.call(this, 'shopifyApi', {
                                                        method: 'GET',
                                                        baseURL,
                                                        url: `/admin/api/${apiVersion}/products/${productId}.json`,
                                                        qs,
                                                })) as IDataObject;

                                                const product = response.product as IDataObject | undefined;

                                                if (!product) {
                                                        throw new NodeOperationError(this.getNode(), 'No product data returned from Shopify.', {
                                                                itemIndex,
                                                        });
                                                }

                                                returnData.push({
                                                        json: product,
                                                        pairedItem: { item: itemIndex },
                                                });
                                        } else if (operation === 'getAll') {
                                                const limit = this.getNodeParameter('limit', itemIndex, 50) as number;
                                                const additionalFields = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;

                                                const qs: IDataObject = {
                                                        limit,
                                                };

                                                const fieldMappings: Record<string, string> = {
                                                        collectionId: 'collection_id',
                                                        createdAtMax: 'created_at_max',
                                                        createdAtMin: 'created_at_min',
                                                        productType: 'product_type',
                                                        publishedAtMax: 'published_at_max',
                                                        publishedAtMin: 'published_at_min',
                                                        publishedStatus: 'published_status',
                                                        sinceId: 'since_id',
                                                        updatedAtMax: 'updated_at_max',
                                                        updatedAtMin: 'updated_at_min',
                                                };

                                                for (const [key, value] of Object.entries(additionalFields)) {
                                                        if (value === undefined || value === null || value === '') {
                                                                continue;
                                                        }

                                                        if (key === 'status' && value === 'any') {
                                                                continue;
                                                        }

                                                        const parameterName = fieldMappings[key] ?? key;
                                                        qs[parameterName] = value as string;
                                                }

                                                const response = (await this.helpers.requestWithAuthentication.call(this, 'shopifyApi', {
                                                        method: 'GET',
                                                        baseURL,
                                                        url: `/admin/api/${apiVersion}/products.json`,
                                                        qs,
                                                })) as IDataObject;

                                                const products = (response.products as IDataObject[]) || [];

                                                const executionData = this.helpers.returnJsonArray(products);

                                                executionData.forEach((entry) => {
                                                        entry.pairedItem = { item: itemIndex };
                                                });

                                                returnData.push(...executionData);
                                        } else {
                                                throw new NodeOperationError(this.getNode(), `The operation "${operation}" is not supported.`, {
                                                        itemIndex,
                                                });
                                        }
                                } else {
                                        throw new NodeOperationError(this.getNode(), `The resource "${resource}" is not supported.`, {
                                                itemIndex,
                                        });
                                }
                        } catch (error) {
                                if (this.continueOnFail()) {
                                        returnData.push({
                                                json: {
                                                        error: (error as Error).message,
                                                },
                                                pairedItem: { item: itemIndex },
                                        });
                                        continue;
                                }

                                throw error;
                        }
                }

                return [returnData];
        }
}
