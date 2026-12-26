import type { IDataObject, INodeProperties } from 'n8n-workflow';

// A video to follow (Study Reference Video) and fast cuts: what a music video's brief says of them, and the operations' own fields.
const FROM = ['checkReferenceVideo', 'studyReferenceVideo'];
const show = (operation: string[], more: Record<string, string[]> = {}) => ({
	displayOptions: { show: { operation, ...more } },
});

/** The studied video a brief follows, with what it keeps of it and how close it stays and whose energy leads, and fast cuts; every one optional. */
export const REFERENCE_BRIEF_FIELDS: INodeProperties[] = [
	{
		displayName: 'Reference: Video ID',
		name: 'musicReferenceId',
		type: 'string',
		default: '',
		placeholder: 'mvref_…',
		description:
			"Optional: follow this studied video (Study Reference Video, List Reference Videos): yours resembles it, with the song's own artist, people and story. What you ask for always wins over it. Not with Extend or a look.",
	},
	{
		displayName: 'Reference: Keep',
		name: 'musicReferenceParts',
		type: 'multiOptions',
		default: ['camera', 'clothes', 'journey', 'light', 'places'],
		description: "With a Reference: Video ID. What yours keeps of it; the rest is the director's.",
		options: [
			{
				name: 'Camera and Cuts',
				value: 'camera',
				description: 'How it is filmed, and how fast it cuts',
			},
			{ name: 'Clothes', value: 'clothes', description: 'Outfits like its own' },
			{ name: 'Light and Colour', value: 'light', description: 'Its light, palette and texture' },
			{ name: 'Places', value: 'places', description: 'The same types of places' },
			{ name: 'The Journey', value: 'journey', description: 'How it builds from start to end' },
		],
	},
	{
		displayName: 'Reference: How Close',
		name: 'musicReferenceDistance',
		type: 'options',
		default: 'closest',
		description: 'With a Reference: Video ID. How close yours stays to it.',
		options: [
			{
				name: 'Closest',
				value: 'closest',
				description: 'Resembles it, with your artist and a new story',
			},
			{
				name: 'New Story',
				value: 'new-story',
				description: 'Starts from its world and goes somewhere else',
			},
			{
				name: 'Same Feeling',
				value: 'same-feeling',
				description: 'Only its light, colours and energy',
			},
		],
	},
	{
		displayName: 'Reference: Pace',
		name: 'musicReferencePace',
		type: 'options',
		default: 'song',
		description:
			'With a Reference: Video ID. Whose energy leads the cuts and the movement where your song and the video differ.',
		options: [
			{ name: 'The Song', value: 'song' },
			{ name: 'The Video', value: 'video' },
		],
	},
	{
		displayName: 'Fast Cuts on the Beat',
		name: 'musicFastCuts',
		type: 'options',
		default: '',
		description:
			"One move filmed in several places with the same framing, swapped on the song's beat. The quote counts the extra footage. Not with Continuous Takes.",
		options: [
			{
				name: 'As the Reference',
				value: '',
				description: 'Only when the video it follows cuts that fast',
			},
			{ name: 'Off', value: 'off' },
			{ name: 'On', value: 'on' },
		],
	},
];

/** What those fields send: nothing for one left as it was. */
export function referenceBrief(read: (name: string, fallback: unknown) => unknown): IDataObject {
	const id = String(read('musicReferenceId', '') ?? '').trim(),
		parts = read('musicReferenceParts', []) as string[],
		fast = String(read('musicFastCuts', '') ?? '');
	return {
		...(id
			? {
					reference: {
						id,
						...(parts?.length && parts.length < 5 ? { parts } : {}),
						distance: String(read('musicReferenceDistance', 'closest') || 'closest'),
						...(read('musicReferencePace', 'song') === 'video' ? { pace: 'video' } : {}),
					},
				}
			: {}),
		...(fast === 'on' ? { fast_cuts: true } : fast === 'off' ? { fast_cuts: false } : {}),
	};
}

export const REFERENCE_FIELDS: INodeProperties[] = [
	{
		displayName: 'Video From',
		name: 'referenceSource',
		type: 'options',
		default: 'youtube',
		options: [
			{
				name: 'Your Own File',
				value: 'file',
				description:
					'An MP4, MOV or WebM of yours, deleted once studied (a few stills without faces stay until you delete the study)',
			},
			{ name: 'YouTube Link', value: 'youtube' },
		],
		...show(FROM),
	},
	{
		displayName: 'YouTube Link',
		name: 'referenceUrl',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'https://www.youtube.com/watch?v=…',
		...show(FROM, { referenceSource: ['youtube'] }),
	},
	{
		displayName: 'File URL',
		name: 'referenceFileUrl',
		type: 'string',
		default: '',
		required: true,
		description: 'The file_url from Create Upload URL',
		...show(FROM, { referenceSource: ['file'] }),
	},
	{
		displayName: 'File Title',
		name: 'referenceTitle',
		type: 'string',
		default: '',
		description: 'What to call your file',
		...show(FROM, { referenceSource: ['file'] }),
	},
	{
		displayName: 'I Own This Video or Have the Rights to It',
		name: 'referenceRights',
		type: 'boolean',
		default: false,
		required: true,
		...show(['studyReferenceVideo'], { referenceSource: ['file'] }),
	},
	{
		displayName: 'Credits',
		name: 'referenceCredits',
		type: 'number',
		typeOptions: { minValue: 0, numberPrecision: 0 },
		default: 0,
		required: true,
		description:
			'What Check Reference Video says it costs (price.credits). Another price is refused with the current one. Charged once studied, nothing if it fails.',
		...show(['studyReferenceVideo']),
	},
	{
		displayName: 'Wait for the Study',
		name: 'referenceWait',
		type: 'boolean',
		default: true,
		description:
			'Whether to wait the two or three minutes it takes. Off: read it with Get Reference Video until its status is ready.',
		...show(['studyReferenceVideo']),
	},
	{
		displayName: 'Reference ID',
		name: 'referenceId',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'mvref_…',
		...show(['getReferenceVideo', 'deleteReferenceVideo']),
	},
];

const source = (read: (name: string, fallback: unknown) => unknown): Record<string, string> => {
	const text = (name: string) => String(read(name, '') ?? '').trim();
	return read('referenceSource', 'youtube') === 'file'
		? {
				file_url: text('referenceFileUrl'),
				...(text('referenceTitle') ? { title: text('referenceTitle') } : {}),
			}
		: { url: text('referenceUrl') };
};
export const referenceCheckQuery = (read: (name: string, fallback: unknown) => unknown) =>
	'?' + new URLSearchParams(source(read)).toString();
export function referenceStudyRequest(
	read: (name: string, fallback: unknown) => unknown,
): IDataObject {
	const from = source(read);
	return {
		...from,
		...(from.file_url !== undefined
			? { rights_confirmed: read('referenceRights', false) === true }
			: {}),
		credits: Number(read('referenceCredits', 0)),
		...(read('referenceWait', true) === false ? { wait: false } : {}),
	};
}
