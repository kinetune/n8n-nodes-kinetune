import type { IDataObject, INodeProperties } from 'n8n-workflow';

// The artist page's draft as typed fields (node version 3): a field that isn't added is kept as it is, an empty one goes back to
// the theme's own or the artist's.
const list = (value: unknown) =>
	String(value ?? '')
		.split(',')
		.map((v) => v.trim())
		.filter(Boolean);
const orNull = (value: unknown) => String(value ?? '').trim() || null;
/** The ids the app gives its sections, so the same section stays the same one. */
const SECTION_IDS: Record<string, string> = { out_now: 'out' };
const forSection = (...types: string[]) => ({ displayOptions: { show: { type: types } } });

export const PAGE_FIELDS: INodeProperties[] = [
	{
		displayName: 'Accent Color',
		name: 'pageAccent',
		type: 'color',
		default: '',
		description: "Empty: the theme's own",
	},
	{
		displayName: 'Background',
		name: 'pageBackground',
		type: 'options',
		default: 'theme',
		options: [
			{ name: 'A Color', value: 'color' },
			{ name: 'The Photo', value: 'photo' },
			{ name: "The Theme's Own", value: 'theme' },
		],
	},
	{
		displayName: 'Background Color',
		name: 'pageBackgroundColor',
		type: 'color',
		default: '#0c0a08',
		displayOptions: { show: { pageBackground: ['color'] } },
	},
	{
		displayName: 'Buttons',
		name: 'pageButtons',
		type: 'options',
		default: '',
		options: [
			{ name: 'Outline', value: 'outline' },
			{ name: 'Pill', value: 'pill' },
			{ name: 'Solid', value: 'solid' },
			{ name: "The Theme's Own", value: '' },
		],
	},
	{
		displayName: 'Font',
		name: 'pageFont',
		type: 'options',
		default: '',
		options: [
			{ name: 'Anton / Archivo', value: 'anton' },
			{ name: 'Archivo Black / Barlow', value: 'archivo' },
			{ name: 'Bebas / Montserrat', value: 'bebas' },
			{ name: 'Fraunces / Instrument', value: 'fraunces' },
			{ name: 'Playfair / Inter Tight', value: 'playfair' },
			{ name: "The Theme's Own", value: '' },
			{ name: 'Unbounded / Archivo', value: 'unbounded' },
		],
	},
	{
		displayName: 'Layout',
		name: 'pageLayout',
		type: 'options',
		default: '',
		options: [
			{ name: 'One Column', value: 'column' },
			{ name: 'Split', value: 'split' },
			{ name: "The Theme's Own", value: '' },
		],
	},
	{
		displayName: 'Name Shown',
		name: 'pageName',
		type: 'string',
		default: '',
		description: "Empty: the artist's name",
	},
	{
		displayName: 'Photo',
		name: 'pagePhoto',
		type: 'options',
		default: 'picture',
		options: [
			{ name: 'A Frame of a Video', value: 'video' },
			{ name: "The Artist's Picture", value: 'picture' },
		],
	},
	{
		displayName: 'Photo: Video ID',
		name: 'pagePhotoVideoId',
		type: 'string',
		default: '',
		placeholder: 'video_…',
		displayOptions: { show: { pagePhoto: ['video'] } },
	},
	{
		displayName: 'Photo: Second',
		name: 'pagePhotoSeconds',
		type: 'number',
		typeOptions: { minValue: 0, maxValue: 3600, numberPrecision: 2 },
		default: 0,
		description: 'Where in the video the frame is',
		displayOptions: { show: { pagePhoto: ['video'] } },
	},
	{
		displayName: 'Sections',
		name: 'pageSections',
		type: 'fixedCollection',
		typeOptions: { multipleValues: true, sortable: true },
		default: {},
		placeholder: 'Add Section',
		description: 'Replaces every section of the page, in this order',
		options: [
			{
				displayName: 'Section',
				name: 'section',
				values: [
					{
						displayName: 'Area',
						name: 'type',
						type: 'options',
						default: 'out_now',
						options: [
							{ name: 'About', value: 'about' },
							{ name: 'Links', value: 'links' },
							{ name: 'Listen', value: 'listen' },
							{ name: 'Out Now', value: 'out_now' },
							{ name: 'Releases', value: 'releases' },
							{ name: 'Videos', value: 'videos' },
						],
					},
					{
						displayName: 'Big Link ID',
						name: 'big',
						type: 'string',
						default: '',
						description: 'The one link drawn big',
						...forSection('links'),
					},
					{
						displayName: 'Buttons',
						name: 'buttons',
						type: 'string',
						default: 'spotify,apple_music,youtube_music',
						description: 'The listen buttons under it: service IDs, comma-separated',
						...forSection('out_now'),
					},
					{
						displayName: 'Hidden Release IDs',
						name: 'hidden',
						type: 'string',
						default: '',
						description: 'Comma-separated',
						...forSection('releases'),
					},
					{
						displayName: 'How Many',
						name: 'count',
						type: 'options',
						default: 8,
						options: [
							{ name: '4', value: 4 },
							{ name: '8', value: 8 },
							{ name: 'All', value: 0 },
						],
						...forSection('releases'),
					},
					{
						displayName: 'Layout',
						name: 'layout',
						type: 'options',
						default: 'row',
						options: [
							{ name: 'Grid', value: 'grid' },
							{ name: 'One', value: 'one' },
							{ name: 'Row', value: 'row' },
						],
						...forSection('videos'),
					},
					{
						displayName: 'Link IDs',
						name: 'links',
						type: 'string',
						default: '',
						description: 'Profile IDs in order, comma-separated (List Artist Profiles)',
						...forSection('links'),
					},
					{
						displayName: 'Pinned Release ID',
						name: 'pinnedReleaseId',
						type: 'string',
						default: '',
						description: 'Empty: the newest release',
						...forSection('out_now'),
					},
					{
						displayName: 'Plays',
						name: 'plays',
						type: 'options',
						default: 'video',
						options: [
							{ name: 'Cover', value: 'cover' },
							{ name: 'Video', value: 'video' },
						],
						...forSection('out_now'),
					},
					{
						displayName: 'Release IDs',
						name: 'picked',
						type: 'string',
						default: '',
						description: 'Only these, comma-separated. Empty: all of them.',
						...forSection('releases'),
					},
					{
						displayName: 'Services',
						name: 'platforms',
						type: 'string',
						default: '',
						description: 'Service IDs in order, comma-separated. Empty: every listen link shown.',
						...forSection('listen'),
					},
					{
						displayName: 'Style',
						name: 'style',
						type: 'options',
						default: 'buttons',
						options: [
							{ name: 'Buttons', value: 'buttons' },
							{ name: 'Icons', value: 'icons' },
						],
						...forSection('listen'),
					},
					{
						displayName: 'Text',
						name: 'text',
						type: 'string',
						typeOptions: { rows: 4 },
						default: '',
						...forSection('about'),
					},
					{
						displayName: 'Title',
						name: 'title',
						type: 'string',
						default: '',
						description: "Empty: the section's own name",
					},
					{
						displayName: 'Video ID',
						name: 'videoId',
						type: 'string',
						default: '',
						description: 'The video that plays. Empty: the newest one of that song.',
						...forSection('out_now'),
					},
					{
						displayName: 'Videos',
						name: 'items',
						type: 'string',
						default: '',
						description: 'Video IDs, or YouTube, Vimeo and TikTok links, comma-separated',
						...forSection('videos'),
					},
					{
						displayName: 'Visible',
						name: 'visible',
						type: 'boolean',
						default: true,
						description: 'Whether fans see it',
					},
				],
			},
		],
	},
	{
		displayName: 'Social Link IDs',
		name: 'pageSocial',
		type: 'string',
		default: '',
		description:
			'Profile IDs of the icons under the name, up to 8, comma-separated. Empty: every social link shown.',
	},
	{
		displayName: 'Tracking IDs',
		name: 'pageTracking',
		type: 'fixedCollection',
		default: {},
		placeholder: 'Set Tracking IDs',
		description: 'Replaces all three (plans with the page extras)',
		options: [
			{
				displayName: 'IDs',
				name: 'ids',
				values: [
					{
						displayName: 'Google Analytics 4',
						name: 'ga4',
						type: 'string',
						default: '',
						placeholder: 'G-ABC123XYZ',
					},
					{ displayName: 'Meta Pixel', name: 'metaPixel', type: 'string', default: '' },
					{ displayName: 'TikTok Pixel', name: 'tiktokPixel', type: 'string', default: '' },
				],
			},
		],
	},
];

function section(s: IDataObject) {
	const base = { type: s.type, visible: s.visible !== false, title: orNull(s.title) };
	if (s.type === 'out_now') {
		const pinned = orNull(s.pinnedReleaseId);
		return {
			...base,
			release: pinned ? 'pinned' : 'newest',
			pinned_release_id: pinned,
			plays: s.plays ?? 'video',
			video_id: orNull(s.videoId),
			buttons: list(s.buttons),
		};
	}
	if (s.type === 'listen')
		return { ...base, platforms: list(s.platforms), style: s.style ?? 'buttons' };
	if (s.type === 'videos')
		return {
			...base,
			layout: s.layout ?? 'row',
			items: list(s.items).map((v) =>
				/^https?:/i.test(v) ? { kind: 'embed', url: v } : { kind: 'kinetune', video_id: v },
			),
		};
	if (s.type === 'releases') {
		const picked = list(s.picked);
		return {
			...base,
			mode: picked.length ? 'picked' : 'all',
			picked,
			hidden: list(s.hidden),
			count: Number(s.count ?? 8),
		};
	}
	if (s.type === 'links') return { ...base, links: list(s.links), big: orNull(s.big) };
	return { ...base, text: String(s.text ?? '') };
}

/** The draft's changes from the fields added. */
export function pageChanges(fields: IDataObject): IDataObject {
	const out: IDataObject = {},
		has = (name: string) => name in fields;
	if (has('pageAccent')) out.accent = orNull(fields.pageAccent);
	if (has('pageBackground'))
		out.background =
			fields.pageBackground === 'theme'
				? null
				: fields.pageBackground === 'color'
					? { kind: 'color', color: fields.pageBackgroundColor ?? '#0c0a08' }
					: { kind: 'photo' };
	for (const [name, key] of [
		['pageButtons', 'buttons'],
		['pageFont', 'font'],
		['pageLayout', 'layout'],
		['pageName', 'name'],
	])
		if (has(name)) out[key] = orNull(fields[name]);
	if (has('pagePhoto'))
		out.photo =
			fields.pagePhoto === 'video'
				? {
						source: 'video',
						video_id: String(fields.pagePhotoVideoId ?? '').trim(),
						seconds: Number(fields.pagePhotoSeconds ?? 0),
					}
				: { source: 'picture' };
	if (has('pageSocial')) out.social = list(fields.pageSocial);
	if (has('pageSections')) {
		const used: Record<string, number> = {};
		out.sections = (((fields.pageSections as IDataObject).section as IDataObject[]) ?? []).map(
			(s) => {
				const id = SECTION_IDS[String(s.type)] ?? String(s.type),
					times = (used[id] = (used[id] ?? 0) + 1);
				return { id: times > 1 ? `${id}-${times}` : id, ...section(s) };
			},
		);
	}
	if (has('pageTracking')) {
		const ids = (fields.pageTracking as IDataObject).ids as IDataObject | undefined;
		out.tracking = {
			ga4: orNull(ids?.ga4),
			meta_pixel: orNull(ids?.metaPixel),
			tiktok_pixel: orNull(ids?.tiktokPixel),
		};
	}
	return out;
}
