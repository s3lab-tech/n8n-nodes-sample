import type { INodeProperties } from 'n8n-workflow';

export const productOperations: INodeProperties[] = [
        {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                displayOptions: {
                        show: {
                                resource: ['product'],
                        },
                },
                options: [
                        {
                                name: 'Get',
                                value: 'get',
                                action: 'Get a product',
                                description: 'Retrieve a single product by ID',
                        },
                        {
                                name: 'Get Many',
                                value: 'getAll',
                                action: 'Get many products',
                                description: 'Retrieve a list of products',
                        },
                ],
                default: 'getAll',
        },
];

export const productFields: INodeProperties[] = [
        {
                displayName: 'Product ID',
                name: 'productId',
                type: 'string',
                default: '',
                description: 'The numeric ID of the product to retrieve',
                required: true,
                displayOptions: {
                        show: {
                                resource: ['product'],
                                operation: ['get'],
                        },
                },
        },
        {
                displayName: 'Fields',
                name: 'fields',
                type: 'string',
                default: '',
                description: 'Comma-separated list of product fields to return',
                displayOptions: {
                        show: {
                                resource: ['product'],
                                operation: ['get'],
                        },
                },
        },
        {
                displayName: 'Limit',
                name: 'limit',
                type: 'number',
                typeOptions: {
                        minValue: 1,
                },
                default: 50,
                description: 'Max number of results to return',
                displayOptions: {
                        show: {
                                resource: ['product'],
                                operation: ['getAll'],
                        },
                },
        },
        {
                displayName: 'Additional Fields',
                name: 'additionalFields',
                type: 'collection',
                placeholder: 'Add Field',
                default: {},
                displayOptions: {
                        show: {
                                resource: ['product'],
                                operation: ['getAll'],
                        },
                },
                options: [
                        {
                                displayName: 'Collection ID',
                                name: 'collectionId',
                                type: 'string',
                                default: '',
                                description: 'Restrict results to products belonging to this collection ID',
                        },
                        {
                                displayName: 'Created After',
                                name: 'createdAtMin',
                                type: 'dateTime',
                                default: '',
                                description: 'Return products created after this timestamp',
                        },
                        {
                                displayName: 'Created Before',
                                name: 'createdAtMax',
                                type: 'dateTime',
                                default: '',
                                description: 'Return products created before this timestamp',
                        },
                        {
                                displayName: 'Fields',
                                name: 'fields',
                                type: 'string',
                                default: '',
                                description: 'Comma-separated list of product fields to return',
                        },
                        {
                                displayName: 'IDs',
                                name: 'ids',
                                type: 'string',
                                default: '',
                                description: 'Comma-separated list of product IDs to retrieve',
                        },
                        {
                                displayName: 'Order',
                                name: 'order',
                                type: 'string',
                                default: '',
                                description: 'Field and direction to order results by, e.g. created_at DESC',
                        },
                        {
                                displayName: 'Product Type',
                                name: 'productType',
                                type: 'string',
                                default: '',
                                description: 'Filter by product type',
                        },
                        {
                                displayName: 'Published After',
                                name: 'publishedAtMin',
                                type: 'dateTime',
                                default: '',
                                description: 'Return products published after this timestamp',
                        },
                        {
                                displayName: 'Published Before',
                                name: 'publishedAtMax',
                                type: 'dateTime',
                                default: '',
                                description: 'Return products published before this timestamp',
                        },
                        {
                                displayName: 'Published Status',
                                name: 'publishedStatus',
                                type: 'options',
                                default: 'any',
                                options: [
                                        {
                                                name: 'Any',
                                                value: 'any',
                                        },
                                        {
                                                name: 'Published',
                                                value: 'published',
                                        },
                                        {
                                                name: 'Unpublished',
                                                value: 'unpublished',
                                        },
                                ],
                                description: 'Show products with a given publish status',
                        },
                        {
                                displayName: 'Since ID',
                                name: 'sinceId',
                                type: 'string',
                                default: '',
                                description: 'Return products after the specified ID',
                        },
                        {
                                displayName: 'Status',
                                name: 'status',
                                type: 'options',
                                default: 'any',
                                options: [
                                        {
                                                name: 'Any',
                                                value: 'any',
                                        },
                                        {
                                                name: 'Active',
                                                value: 'active',
                                        },
                                        {
                                                name: 'Archived',
                                                value: 'archived',
                                        },
                                        {
                                                name: 'Draft',
                                                value: 'draft',
                                        },
                                ],
                                description: 'Filter by product status',
                        },
                        {
                                displayName: 'Title',
                                name: 'title',
                                type: 'string',
                                default: '',
                                description: 'Filter by product title',
                        },
                        {
                                displayName: 'Updated After',
                                name: 'updatedAtMin',
                                type: 'dateTime',
                                default: '',
                                description: 'Return products updated after this timestamp',
                        },
                        {
                                displayName: 'Updated Before',
                                name: 'updatedAtMax',
                                type: 'dateTime',
                                default: '',
                                description: 'Return products updated before this timestamp',
                        },
                        {
                                displayName: 'Vendor',
                                name: 'vendor',
                                type: 'string',
                                default: '',
                                description: 'Filter by vendor name',
                        },
                ],
        },
];
