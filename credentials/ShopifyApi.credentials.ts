import type {
        IAuthenticateGeneric,
        ICredentialTestRequest,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ShopifyApi implements ICredentialType {
        name = 'shopifyApi';
        displayName = 'Shopify API';
        documentationUrl = 'https://shopify.dev/docs/api/admin-rest';

        properties: INodeProperties[] = [
                {
                        displayName: 'Shop Domain',
                        name: 'shopDomain',
                        type: 'string',
                        default: '',
                        placeholder: 'your-store.myshopify.com',
                        description: 'The myshopify domain for your store (with or without protocol)',
                },
                {
                        displayName: 'Admin API Access Token',
                        name: 'accessToken',
                        type: 'string',
                        typeOptions: {
                                password: true,
                        },
                        default: '',
                        description: 'Private Admin API access token generated from the Shopify Admin',
                },
                {
                        displayName: 'API Version',
                        name: 'apiVersion',
                        type: 'string',
                        default: '2024-01',
                        description: 'Shopify Admin API version to use (e.g. 2024-01)',
                },
        ];

        authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-Shopify-Access-Token': '={{$credentials.accessToken}}',
                        },
                },
        };

        test: ICredentialTestRequest = {
                request: {
                        baseURL: '={{"https://" + ($credentials.shopDomain || "")}}',
                        url: '={{"/admin/api/" + ($credentials.apiVersion || "2024-01") + "/shop.json"}}',
                },
        };
}
