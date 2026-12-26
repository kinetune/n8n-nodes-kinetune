import type { IDataObject, IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { PAGE_FIELDS } from './artistPage';

// Node version 3 follows n8n's UI guidelines: what must be filled in stays at the top of the form, everything optional is in one
// Additional Fields collection per operation. Versions 1 and 2 keep their flat fields, so saved workflows never change.
// The fields are written once (the flat list in Kinetune.node.ts) and laid out here for each version.
const FLAT = [1, 2];
const GROUPED = [3];
export const ADDITIONAL = 'additionalFields';

/** Always filled in on version 3: the choices other fields hang on, what sets the price, and confirmations. With a list, only for
 *  those operations. */
const REQUIRED_IN_3: Record<string, true | string[]> = {
	videoType: true,
	canvasPicture: true,
	canvasLoop: true,
	motionFrom: true,
	musicModel: true,
	aspectRatios: true,
	draftScope: true,
	draftType: ['getVideoDraft', 'editVideoDraft'],
	characterMode: true,
	kitKind: true,
	kitSource: true,
	clipKind: true,
	clipCount: true,
	clipCredits: true,
	clipImportSource: true,
	stockKind: true,
	artistImageSource: true,
	coverSource: true,
	coverCount: true,
	referenceSource: true,
	referenceRights: true,
	songModel: true,
	songLyricsSource: true,
	songLyrics: true,
	songVoice: true,
	songTakes: true,
	lyrics: ['setSongLyrics'],
	voiceSource: true,
	voiceSongId: true,
	voiceUploadUrl: true,
	voiceAiMade: true,
	voiceConsent: true,
	picturesConfirm: true,
	picturesCredits: true,
	kitAnglesConfirm: true,
	kitAnglesCredits: true,
	castCredits: true,
	transcribeCredits: true,
	catalogConfirmed: true,
	shareRightsConfirmed: true,
	organizationType: true,
};
/** Replaced by typed fields on version 3. */
const DROPPED_IN_3 = ['pageJson'];
const TYPED_IN_3: Record<string, INodeProperties[]> = { updateArtistPage: PAGE_FIELDS };

type Conditions = Record<string, unknown[]>;
const showOf = (p: INodeProperties) => (p.displayOptions?.show ?? {}) as Conditions;
const requiredFor = (p: INodeProperties, operation: string) => {
	const rule = REQUIRED_IN_3[p.name];
	return p.required === true || rule === true || (Array.isArray(rule) && rule.includes(operation));
};
const forVersions = (
	p: INodeProperties,
	versions: number[],
	extra: Partial<INodeProperties> = {},
	show: Conditions = {},
): INodeProperties =>
	({
		...p,
		...extra,
		displayOptions: { ...p.displayOptions, show: { ...showOf(p), ...show, '@version': versions } },
	}) as INodeProperties;

/** "operation/field" → its default: n8n gives no value for a field that wasn't added to a collection. */
const defaults = new Map<string, unknown>();

/** The node's fields for every version, from the flat list. */
export function versionedFields(flat: INodeProperties[]): INodeProperties[] {
	const top: INodeProperties[] = [];
	// One collection per operation (and video type: their fields have nothing in common).
	const groups = new Map<
		string,
		{ operation: string; videoType?: string; fields: INodeProperties[] }
	>();
	const topNames = (operation: string) =>
		new Set(
			flat
				.filter(
					(p) => (showOf(p).operation as string[]).includes(operation) && requiredFor(p, operation),
				)
				.map((p) => p.name),
		);
	for (const p of flat) {
		const operations = showOf(p).operation as string[];
		const needed = operations.filter((o) => requiredFor(p, o)),
			optional = operations.filter((o) => !requiredFor(p, o));
		if (p.required === true) {
			top.push(p);
			continue;
		}
		top.push(forVersions(p, FLAT));
		if (needed.length) top.push(forVersions(p, GROUPED, { required: true }, { operation: needed }));
		if (DROPPED_IN_3.includes(p.name)) continue;
		for (const operation of optional) {
			const videoType = showOf(p).videoType?.[0] as string | undefined,
				key = `${operation}/${videoType ?? ''}`;
			const group = groups.get(key) ?? { operation, videoType, fields: [] };
			groups.set(key, group);
			// Inside a collection a condition names its sibling, or "/field" for one at the top of the form.
			const names = topNames(operation);
			const inside = (conditions: Conditions = {}) =>
				Object.fromEntries(
					Object.entries(conditions)
						.filter(([name]) => name !== 'operation' && name !== 'videoType')
						.map(([name, values]) => [names.has(name) ? '/' + name : name, values]),
				);
			const { displayOptions, ...field } = p,
				show = inside(showOf(p)),
				hide = inside(displayOptions?.hide as Conditions | undefined);
			const conditions = {
				...(Object.keys(show).length ? { show } : {}),
				...(Object.keys(hide).length ? { hide } : {}),
			};
			defaults.set(`${operation}/${p.name}`, p.type === 'resourceLocator' ? '' : p.default);
			group.fields.push({
				...field,
				...(Object.keys(conditions).length ? { displayOptions: conditions } : {}),
			} as INodeProperties);
		}
	}
	for (const [operation, fields] of Object.entries(TYPED_IN_3))
		groups.get(operation + '/')!.fields.push(...fields);
	// Operations with the very same fields share one collection.
	const collections = new Map<
		string,
		{ operations: string[]; videoType?: string; fields: INodeProperties[] }
	>();
	for (const { operation, videoType, fields } of groups.values()) {
		const key = JSON.stringify([videoType, fields]),
			same = collections.get(key);
		if (same) same.operations.push(operation);
		else collections.set(key, { operations: [operation], videoType, fields });
	}
	return [
		...top,
		...[...collections.values()].map(
			({ operations, videoType, fields }): INodeProperties => ({
				displayName: 'Additional Fields',
				name: ADDITIONAL,
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				options: [...fields].sort((a, b) => a.displayName.localeCompare(b.displayName)),
				displayOptions: {
					show: {
						operation: operations,
						...(videoType ? { videoType: [videoType] } : {}),
						'@version': GROUPED,
					},
				},
			}),
		),
	];
}

/** What the Additional Fields hold on version 3; empty before it. */
export const additionalOf = (ctx: IExecuteFunctions, index: number) =>
	Number(ctx.getNode().typeVersion) >= 3
		? (ctx.getNodeParameter(ADDITIONAL, index, {}) as IDataObject)
		: {};

/** Reads a field wherever the node's version keeps it. One not added to Additional Fields has its default. */
export function fieldValue(
	ctx: IExecuteFunctions,
	name: string,
	index: number,
	fallback?: unknown,
	options?: { extractValue?: boolean },
): unknown {
	const additional = additionalOf(ctx, index);
	if (name in additional) {
		const value = additional[name];
		return options?.extractValue && value && typeof value === 'object' && '__rl' in value
			? (value as IDataObject).value
			: value;
	}
	if (Number(ctx.getNode().typeVersion) >= 3 && name !== 'operation') {
		const key = `${ctx.getNodeParameter('operation', index)}/${name}`;
		// A field can be required for one kind and optional for another (a kit piece's artist): the one at the top comes first.
		if (defaults.has(key)) return ctx.getNodeParameter(name, index, defaults.get(key), options);
	}
	return ctx.getNodeParameter(name, index, fallback, options);
}
