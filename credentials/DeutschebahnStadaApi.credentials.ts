import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DeutschebahnStadaApi implements ICredentialType {
        name = 'N8nDevDeutschebahnStadaApi';

        displayName = 'Deutschebahn Stada API';

        icon: Icon = { light: 'file:../nodes/DeutschebahnStada/deutschebahn-stada.png', dark: 'file:../nodes/DeutschebahnStada/deutschebahn-stada.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Deutschebahn Stada API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
