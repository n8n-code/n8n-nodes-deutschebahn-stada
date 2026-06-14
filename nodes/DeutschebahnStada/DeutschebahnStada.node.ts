import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class DeutschebahnStada implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Deutschebahn Stada',
                name: 'N8nDevDeutschebahnStada',
                icon: { light: 'file:./deutschebahn-stada.png', dark: 'file:./deutschebahn-stada.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'DB Station&Service AG API for German railway station master data.',
                defaults: { name: 'Deutschebahn Stada' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDeutschebahnStadaApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
