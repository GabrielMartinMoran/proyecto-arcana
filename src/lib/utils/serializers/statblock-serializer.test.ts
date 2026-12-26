import type { Creature } from '$lib/types/creature';
import { describe, expect, it } from 'vitest';
import { serializeStatblockAsMD, serializeStatblocksAsMDTable } from './statblock-serializer';

const creature: Creature = {
	id: 'guardian',
	name: 'Guardián',
	lineage: 'Constructo',
	tier: 1,
	size: 'Mediano',
	attributes: { body: 2, reflexes: 1, mind: 0, instinct: 0, presence: 0 },
	stats: {
		maxHealth: 8,
		evasion: { value: 1, note: null },
		physicalMitigation: { value: 1, note: null },
		magicalMitigation: { value: 1, note: null },
		speed: { value: 5, note: null },
	},
	languages: [],
	attacks: [],
	traits: [
		{ name: 'Coraza rúnica', detail: 'Absorbe daño.', uses: { type: 'RELOAD', qty: 5 } },
		{ name: 'Alerta', detail: 'Advierte a sus aliados.', uses: { type: 'USES', qty: 2 } },
		{ name: 'Vigilante', detail: 'No duerme.' },
	],
	actions: [],
	reactions: [],
	interactions: [],
	behavior: '',
	img: null,
};

describe('statblock trait uses in Markdown', () => {
	it('serializes trait uses alongside each detail and leaves passive traits unchanged', () => {
		expect(serializeStatblockAsMD(creature)).toContain(
			[
				'## Rasgos',
				'- **Coraza rúnica:** Absorbe daño. (Usos: 5 [Recarga 5+])',
				'- **Alerta:** Advierte a sus aliados. (Usos: 2)',
				'- **Vigilante:** No duerme.',
				'',
			].join('\n'),
		);
	});

	it('includes trait uses in the bestiary table traits cell', () => {
		const [header, , row] = serializeStatblocksAsMDTable([creature]).split('\n');
		const traitsIndex = header.split('|').indexOf(' **Rasgos** ');

		expect(row.split('|')[traitsIndex]?.trim()).toBe(
			'Coraza rúnica [5 [Recarga 5+]]: Absorbe daño.; Alerta [2]: Advierte a sus aliados.; Vigilante: No duerme.',
		);
	});
});
