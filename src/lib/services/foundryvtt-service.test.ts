import type { Creature } from '$lib/types/creature';
import { Character } from '$lib/types/character';
import { get } from 'svelte/store';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { foundryParams, useFoundryVTTService } from './foundryvtt-service';

const { mockPage } = vi.hoisted(() => {
	// eslint-disable-next-line @typescript-eslint/no-require-imports
	const { writable } = require('svelte/store');
	return {
		mockPage: writable({ url: new URL('http://localhost/') }),
	};
});

vi.mock('$app/stores', () => ({
	page: mockPage,
}));

vi.mock('$app/environment', () => ({
	browser: true,
}));

vi.mock('$lib/utils/token-cutter', () => ({
	createCircularToken: vi.fn().mockResolvedValue('mock-token-url'),
}));

describe('foundryParams', () => {
	beforeEach(() => {
		mockPage.set({ url: new URL('http://localhost/') });
	});

	describe('query string detection', () => {
		it('detects Foundry mode from query string', () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const params = get(foundryParams);

			expect(params.isFoundry).toBe(true);
			expect(params.uuid).toBe('Actor.123');
		});

		it('reads startHp and startMax from query string', () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123&startHp=8&startMax=10'),
			});

			const params = get(foundryParams);

			expect(params.startHp).toBe('8');
			expect(params.startMax).toBe('10');
		});

		it('FEAT temp-hp-damage-absorption — reads startTemp from query string', () => {
			mockPage.set({
				url: new URL(
					'http://localhost/?mode=foundry&uuid=Actor.123&startHp=8&startMax=10&startTemp=3',
				),
			});

			const params = get(foundryParams);

			expect(params.startTemp).toBe('3');
		});

		it('reads tokenOffsetX and tokenOffsetY from query string', () => {
			mockPage.set({
				url: new URL(
					'http://localhost/?mode=foundry&uuid=Actor.123&tokenOffsetX=-25&tokenOffsetY=15',
				),
			});

			const params = get(foundryParams);

			expect(params.tokenOffsetX).toBe(-25);
			expect(params.tokenOffsetY).toBe(15);
		});

		it('defaults token offsets to 0 when not provided', () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const params = get(foundryParams);

			expect(params.tokenOffsetX).toBe(0);
			expect(params.tokenOffsetY).toBe(0);
		});

		it('reads a valid borderColor param', () => {
			mockPage.set({
				url: new URL(
					'http://localhost/embedded/characters/user-1/char-1?mode=foundry&uuid=Actor.123&borderColor=%23d35400',
				),
			});

			const params = get(foundryParams);

			expect(params.borderColor).toBe('#d35400');
		});

		it('returns a null borderColor when missing or invalid', () => {
			mockPage.set({
				url: new URL(
					'http://localhost/embedded/characters/user-1/char-1?mode=foundry&uuid=Actor.123',
				),
			});
			expect(get(foundryParams).borderColor).toBeNull();

			mockPage.set({
				url: new URL(
					'http://localhost/embedded/characters/user-1/char-1?mode=foundry&uuid=Actor.123&borderColor=purple',
				),
			});
			expect(get(foundryParams).borderColor).toBeNull();

			mockPage.set({
				url: new URL(
					'http://localhost/embedded/characters/user-1/char-1?mode=foundry&uuid=Actor.123&borderColor=%23ggg000',
				),
			});
			expect(get(foundryParams).borderColor).toBeNull();
		});

		it('returns isFoundry false when mode is missing', () => {
			mockPage.set({
				url: new URL('http://localhost/?uuid=Actor.123'),
			});

			const params = get(foundryParams);

			expect(params.isFoundry).toBe(false);
			expect(params.uuid).toBe('Actor.123');
		});

		it('falls back to actorId when uuid is missing', () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&actorId=Actor.456'),
			});

			const params = get(foundryParams);

			expect(params.uuid).toBe('Actor.456');
		});
	});

	describe('hash params fallback', () => {
		it('detects Foundry mode from hash params when query string is empty', () => {
			mockPage.set({
				url: new URL('http://localhost/#mode=foundry&uuid=Actor.123'),
			});

			const params = get(foundryParams);

			expect(params.isFoundry).toBe(true);
			expect(params.uuid).toBe('Actor.123');
		});

		it('reads startHp and startMax from hash params fallback', () => {
			mockPage.set({
				url: new URL('http://localhost/#mode=foundry&uuid=Actor.123&startHp=8&startMax=10'),
			});

			const params = get(foundryParams);

			expect(params.startHp).toBe('8');
			expect(params.startMax).toBe('10');
		});

		it('prefers query string over hash params', () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.query#mode=web&uuid=Actor.hash'),
			});

			const params = get(foundryParams);

			expect(params.isFoundry).toBe(true);
			expect(params.uuid).toBe('Actor.query');
		});

		it('falls back to hash params when query param is missing', () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry#uuid=Actor.hash'),
			});

			const params = get(foundryParams);

			expect(params.isFoundry).toBe(true);
			expect(params.uuid).toBe('Actor.hash');
		});
	});
});

describe('useFoundryVTTService', () => {
	let postMessageSpy: ReturnType<typeof vi.fn>;

	beforeEach(() => {
		postMessageSpy = vi.fn();
		vi.stubGlobal('parent', { postMessage: postMessageSpy });
		mockPage.set({ url: new URL('http://localhost/') });
	});

	describe('syncCreatureState', () => {
		const createTestCreature = (overrides: Partial<Creature> = {}): Creature => ({
			id: 'goblin-1',
			name: 'Goblin',
			lineage: 'Goblinoide',
			tier: 1,
			size: 'Mediano',
			attributes: { body: 2, reflexes: 3, mind: 1, instinct: 2, presence: 1 },
			stats: {
				maxHealth: 8,
				evasion: { value: 1, note: null },
				physicalMitigation: { value: 0, note: null },
				magicalMitigation: { value: 0, note: null },
				speed: { value: 6, note: null },
			},
			languages: [],
			attacks: [],
			traits: [],
			actions: [],
			reactions: [],
			interactions: [],
			behavior: 'Actúa en pequeños grupos.',
			img: null,
			...overrides,
		});

		it('sends UPDATE_ACTOR message with creature name and hp when in Foundry mode', async () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const creature = createTestCreature();
			const { syncCreatureState } = useFoundryVTTService();
			await syncCreatureState(creature);

			expect(postMessageSpy).toHaveBeenCalledTimes(1);
			const payload = postMessageSpy.mock.calls[0][0];
			expect(payload.type).toBe('UPDATE_ACTOR');
			expect(payload.uuid).toBe('Actor.123');
			expect(payload.actorId).toBe('Actor.123');
			expect(payload.payload.name).toBe('Goblin');
			expect(payload.payload.hp.value).toBe(8);
			expect(payload.payload.hp.max).toBe(8);
			expect(payload.payload.initiative).toBe(3);
		});

		it('FEAT foundry-actor-speed-synchronization — NPC speed is sent to Foundry', async () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const creature = createTestCreature();
			const { syncCreatureState } = useFoundryVTTService();
			await syncCreatureState(creature);

			expect(postMessageSpy).toHaveBeenCalledTimes(1);
			expect(postMessageSpy.mock.calls[0][0].payload.speed).toBe(6);
		});

		it('does not send message when not in Foundry mode', async () => {
			mockPage.set({
				url: new URL('http://localhost/'),
			});

			const creature = createTestCreature();
			const { syncCreatureState } = useFoundryVTTService();
			await syncCreatureState(creature);

			expect(postMessageSpy).not.toHaveBeenCalled();
		});

		it('does not send message when uuid is missing', async () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry'),
			});

			const creature = createTestCreature();
			const { syncCreatureState } = useFoundryVTTService();
			await syncCreatureState(creature);

			expect(postMessageSpy).not.toHaveBeenCalled();
		});

		it('calls createCircularToken with offset params from URL', async () => {
			const { createCircularToken } = await import('$lib/utils/token-cutter');
			mockPage.set({
				url: new URL(
					'http://localhost/?mode=foundry&uuid=Actor.123&tokenOffsetX=-30&tokenOffsetY=20',
				),
			});

			const creature = createTestCreature({ img: 'creature.png' });
			const { syncCreatureState } = useFoundryVTTService();
			await syncCreatureState(creature);

			expect(createCircularToken).toHaveBeenCalledWith('creature.png', 256, 8, '#990000', -30, 20);
		});

		it('FEAT token-border-color-selection — uses the borderColor param for the creature border', async () => {
			const { createCircularToken } = await import('$lib/utils/token-cutter');
			vi.mocked(createCircularToken).mockClear();
			mockPage.set({
				url: new URL(
					'http://localhost/embedded/npc?mode=foundry&uuid=Actor.123&borderColor=%23d35400',
				),
			});

			const creature = createTestCreature({ img: 'creature.png' });
			const { syncCreatureState } = useFoundryVTTService();
			await syncCreatureState(creature);

			expect(createCircularToken).toHaveBeenCalledWith('creature.png', 256, 8, '#d35400', 0, 0);
		});

		it('FEAT token-border-color-selection — falls back to red for an invalid borderColor and lets a live override win', async () => {
			const { createCircularToken } = await import('$lib/utils/token-cutter');
			vi.mocked(createCircularToken).mockClear();
			mockPage.set({
				url: new URL(
					'http://localhost/embedded/bestiary/goblin?mode=foundry&uuid=Actor.123&borderColor=not-a-color',
				),
			});

			const creature = createTestCreature({ img: 'creature.png' });
			const { syncCreatureState } = useFoundryVTTService();
			await syncCreatureState(creature);
			expect(createCircularToken).toHaveBeenCalledWith('creature.png', 256, 8, '#990000', 0, 0);

			vi.mocked(createCircularToken).mockClear();
			await syncCreatureState(creature, '#1b7a2f');
			expect(createCircularToken).toHaveBeenCalledWith('creature.png', 256, 8, '#1b7a2f', 0, 0);
		});

		it('FEAT token-border-color-selection — ignores an invalid live override and keeps the route default', async () => {
			const { createCircularToken } = await import('$lib/utils/token-cutter');
			vi.mocked(createCircularToken).mockClear();
			mockPage.set({
				url: new URL('http://localhost/embedded/npc?mode=foundry&uuid=Actor.123'),
			});

			const creature = createTestCreature({ img: 'creature.png' });
			const { syncCreatureState } = useFoundryVTTService();
			await syncCreatureState(creature, 'javascript:alert(1)');

			expect(createCircularToken).toHaveBeenCalledWith('creature.png', 256, 8, '#990000', 0, 0);
		});

		it('FEAT npc-ability-usage-metadata-sync — sync sends only explicit valid uses declarations', async () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const creature = createTestCreature({
				actions: [
					{
						name: 'Aliento de fuego',
						detail: 'Área cercana.',
						uses: { type: 'RELOAD', qty: 6 },
					},
					{
						name: 'Golpe poderoso',
						detail: 'Uso limitado.',
						uses: { type: 'USES', qty: 3 },
					},
					{
						name: 'Presencia menor',
						detail: 'Sin contador.',
						uses: null,
					},
				],
				attacks: [
					{
						name: 'Mordisco',
						bonus: 4,
						damage: '1d8',
						note: 'Recarga 6 en texto libre',
					},
				],
			});

			const { syncCreatureState } = useFoundryVTTService();
			await syncCreatureState(creature);

			const definitions = postMessageSpy.mock.calls[0][0].payload.npcAbilityDefinitions;
			expect(definitions).toEqual([
				expect.objectContaining({
					id: 'goblin-1:actions:aliento-de-fuego:1',
					name: 'Aliento de fuego',
					source: 'actions',
					type: 'RELOAD',
					max: 1,
					rechargeTarget: 6,
					order: 0,
				}),
				expect.objectContaining({
					id: 'goblin-1:actions:golpe-poderoso:1',
					name: 'Golpe poderoso',
					source: 'actions',
					type: 'USES',
					max: 3,
					order: 1,
				}),
			]);
		});

		it('sends only valid trait uses to Foundry without changing a same-named action ID', async () => {
			mockPage.set({ url: new URL('http://localhost/?mode=foundry&uuid=Actor.123') });
			const creature = createTestCreature({
				actions: [{ name: 'Coraza rúnica', detail: '', uses: { type: 'USES', qty: 2 } }],
				traits: [
					{ name: 'Sigilo', detail: 'Actúa desde las sombras.' },
					{ name: 'Coraza rúnica', detail: '', uses: { type: 'RELOAD', qty: 5 } },
					{ name: 'Alerta', detail: '', uses: { type: 'USES', qty: 3 } },
					{ name: 'Resistencia', detail: '', uses: null },
					{ name: 'Sin reserva', detail: '', uses: { type: 'USES', qty: 0 } },
				],
			});

			await useFoundryVTTService().syncCreatureState(creature);

			expect(postMessageSpy.mock.calls[0][0].payload.npcAbilityDefinitions).toEqual([
				{
					id: 'goblin-1:actions:coraza-runica:1',
					name: 'Coraza rúnica',
					source: 'actions',
					type: 'USES',
					max: 2,
					order: 0,
				},
				{
					id: 'goblin-1:traits:coraza-runica:1',
					name: 'Coraza rúnica',
					source: 'traits',
					type: 'RELOAD',
					max: 1,
					rechargeTarget: 5,
					order: 1,
				},
				{
					id: 'goblin-1:traits:alerta:1',
					name: 'Alerta',
					source: 'traits',
					type: 'USES',
					max: 3,
					order: 2,
				},
			]);
		});

		it('FEAT npc-ability-usage-metadata-sync — reload definitions use recharge target as target not max uses', async () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const creature = createTestCreature({
				actions: [
					{
						name: 'Aliento de fuego',
						detail: 'Recarga.',
						uses: { type: 'RELOAD', qty: 6 },
					},
				],
			});

			const { syncCreatureState } = useFoundryVTTService();
			await syncCreatureState(creature);

			const [definition] = postMessageSpy.mock.calls[0][0].payload.npcAbilityDefinitions;
			expect(definition.max).toBe(1);
			expect(definition.rechargeTarget).toBe(6);
		});
	});

	describe('syncCharacterState', () => {
		const createTestCharacter = (overrides: any = {}) => ({
			id: 'char-1',
			name: 'Test Character',
			img: 'character.png',
			currentHP: 50,
			maxHP: 100,
			initiative: 5,
			...overrides,
		});

		it('calls createCircularToken with offset params from URL', async () => {
			const { createCircularToken } = await import('$lib/utils/token-cutter');
			mockPage.set({
				url: new URL(
					'http://localhost/?mode=foundry&uuid=Actor.123&tokenOffsetX=10&tokenOffsetY=-15',
				),
			});

			const character = createTestCharacter();
			const { syncCharacterState } = useFoundryVTTService();
			await syncCharacterState(character);

			expect(postMessageSpy.mock.calls[0][0].payload.initiative).toBe(5);

			expect(createCircularToken).toHaveBeenCalledWith('character.png', 256, 8, '#000000', 10, -15);
		});

		it('FEAT foundry-actor-speed-synchronization — character speed is sent to Foundry', async () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const character = createTestCharacter({ speed: 7, img: null });
			const { syncCharacterState } = useFoundryVTTService();
			await syncCharacterState(character);

			expect(postMessageSpy).toHaveBeenCalledTimes(1);
			expect(postMessageSpy.mock.calls[0][0].payload.speed).toBe(7);
		});

		it('uses default offset 0 when URL params are missing', async () => {
			const { createCircularToken } = await import('$lib/utils/token-cutter');
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const character = createTestCharacter();
			const { syncCharacterState } = useFoundryVTTService();
			await syncCharacterState(character);

			expect(createCircularToken).toHaveBeenCalledWith('character.png', 256, 8, '#000000', 0, 0);
		});

		it('FEAT token-border-color-selection — uses the borderColor param for the character border', async () => {
			const { createCircularToken } = await import('$lib/utils/token-cutter');
			vi.mocked(createCircularToken).mockClear();
			mockPage.set({
				url: new URL(
					'http://localhost/embedded/characters/user-1/char-1?mode=foundry&uuid=Actor.123&borderColor=%239aa0a6',
				),
			});

			const character = createTestCharacter();
			const { syncCharacterState } = useFoundryVTTService();
			await syncCharacterState(character);

			expect(createCircularToken).toHaveBeenCalledWith('character.png', 256, 8, '#9aa0a6', 0, 0);
		});

		it('FEAT token-border-color-selection — falls back to black for an invalid borderColor and lets a live override win', async () => {
			const { createCircularToken } = await import('$lib/utils/token-cutter');
			vi.mocked(createCircularToken).mockClear();
			mockPage.set({
				url: new URL(
					'http://localhost/embedded/characters/user-1/char-1?mode=foundry&uuid=Actor.123&borderColor=purple',
				),
			});

			const character = createTestCharacter();
			const { syncCharacterState } = useFoundryVTTService();
			await syncCharacterState(character);
			expect(createCircularToken).toHaveBeenCalledWith('character.png', 256, 8, '#000000', 0, 0);

			vi.mocked(createCircularToken).mockClear();
			await syncCharacterState(character, '#e6b800');
			expect(createCircularToken).toHaveBeenCalledWith('character.png', 256, 8, '#e6b800', 0, 0);
		});

		it('FEAT foundry-v14-health-sync — sends zero current health to Foundry', async () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const character = createTestCharacter({ currentHP: 0, maxHP: 12, img: null });
			const { syncCharacterState } = useFoundryVTTService();
			await syncCharacterState(character);

			expect(postMessageSpy).toHaveBeenCalledTimes(1);
			expect(postMessageSpy.mock.calls[0][0].payload.hp).toEqual({ value: 0, max: 12, temp: 0 });
		});

		it('FEAT temp-hp-damage-absorption — character temporary HP is sent to Foundry', async () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const character = createTestCharacter({ tempHP: 6, img: null });
			const { syncCharacterState } = useFoundryVTTService();
			await syncCharacterState(character);

			expect(postMessageSpy).toHaveBeenCalledTimes(1);
			expect(postMessageSpy.mock.calls[0][0].payload.hp).toEqual({ value: 50, max: 100, temp: 6 });
		});

		it('FEAT temp-hp-damage-absorption — temporary HP defaults to 0 when missing or invalid', async () => {
			mockPage.set({
				url: new URL('http://localhost/?mode=foundry&uuid=Actor.123'),
			});

			const { syncCharacterState } = useFoundryVTTService();
			await syncCharacterState(createTestCharacter({ tempHP: undefined, img: null }));
			expect(postMessageSpy.mock.calls[0][0].payload.hp.temp).toBe(0);

			await syncCharacterState(createTestCharacter({ tempHP: NaN, img: null }));
			expect(postMessageSpy.mock.calls[1][0].payload.hp.temp).toBe(0);
		});
	});

	describe('Foundry-originated health updates', () => {
		it('FEAT foundry-health-precedence — applies Foundry current and maximum health to a character instance', async () => {
			const { applyFoundryHealthToCharacter } = useFoundryVTTService();
			const character = createCharacterInstance({ currentHP: 10, body: 2 });

			const updated = applyFoundryHealthToCharacter(character, { value: 5, max: 9 });

			expect(updated.currentHP).toBe(5);
			expect(updated.maxHP).toBe(9);
		});

		it('FEAT foundry-health-precedence — applies Foundry max HP without overriding the original maxHP getter', async () => {
			const { applyFoundryHealthToCharacter } = useFoundryVTTService();
			const character = createCharacterInstance({ currentHP: 10, body: 2 });

			const updated = applyFoundryHealthToCharacter(character, { value: 5, max: 9 });

			expect(updated).not.toBe(character);
			expect(Object.getOwnPropertyDescriptor(character, 'maxHP')).toBeUndefined();
			expect(Object.getOwnPropertyDescriptor(updated, 'maxHP')).toBeUndefined();
			expect(character.maxHP).toBe(11);
			expect(updated.maxHP).toBe(9);
		});

		it('FEAT temp-hp-damage-absorption — applies Foundry temporary HP with the same authority as current health', () => {
			const { applyFoundryHealthToCharacter } = useFoundryVTTService();
			const character = createCharacterInstance({ currentHP: 10, body: 2 });

			const updated = applyFoundryHealthToCharacter(character, { value: 5, max: 9, temp: 3 });

			expect(updated.currentHP).toBe(5);
			expect(updated.tempHP).toBe(3);
		});

		it('FEAT temp-hp-damage-absorption — clamps negative Foundry temporary HP at 0', () => {
			const { applyFoundryHealthToCharacter } = useFoundryVTTService();
			const character = createCharacterInstance({ currentHP: 10, body: 2 });

			const updated = applyFoundryHealthToCharacter(character, { value: 5, max: 9, temp: -2 });

			expect(updated.tempHP).toBe(0);
		});

		it('FEAT temp-hp-damage-absorption — keeps the current temporary HP when the message has none', () => {
			const { applyFoundryHealthToCharacter } = useFoundryVTTService();
			const character = createCharacterInstance({ currentHP: 10, body: 2 });
			character.tempHP = 4;

			const updated = applyFoundryHealthToCharacter(character, { value: 5, max: 9 });

			expect(updated.tempHP).toBe(4);
		});

		it('FEAT foundry-health-precedence — receives typed Foundry health messages without forcing iframe reload', () => {
			const { subscribeToFoundryHealthUpdates } = useFoundryVTTService();
			const onHealth = vi.fn();

			const unsubscribe = subscribeToFoundryHealthUpdates(onHealth);
			window.dispatchEvent(
				new MessageEvent('message', {
					data: {
						type: 'FOUNDRY_HEALTH_UPDATE',
						payload: { hp: { value: 6, max: 12, temp: 2 } },
					},
				}),
			);

			expect(onHealth).toHaveBeenCalledWith({ value: 6, max: 12, temp: 2 });

			unsubscribe();
			window.dispatchEvent(
				new MessageEvent('message', {
					data: {
						type: 'FOUNDRY_HEALTH_UPDATE',
						payload: { hp: { value: 4, max: 12, temp: 1 } },
					},
				}),
			);

			expect(onHealth).toHaveBeenCalledTimes(1);
		});
	});

	describe('Foundry-originated token color updates', () => {
		it('forwards valid FOUNDRY_TOKEN_COLOR_UPDATE hex colors', () => {
			const { subscribeToFoundryTokenColorUpdates } = useFoundryVTTService();
			const onColor = vi.fn();

			const unsubscribe = subscribeToFoundryTokenColorUpdates(onColor);
			window.dispatchEvent(
				new MessageEvent('message', {
					data: { type: 'FOUNDRY_TOKEN_COLOR_UPDATE', color: '#d35400' },
				}),
			);

			expect(onColor).toHaveBeenCalledWith('#d35400');

			unsubscribe();
			window.dispatchEvent(
				new MessageEvent('message', {
					data: { type: 'FOUNDRY_TOKEN_COLOR_UPDATE', color: '#1b7a2f' },
				}),
			);

			expect(onColor).toHaveBeenCalledTimes(1);
		});

		it('ignores unrelated messages and payloads with an invalid color', () => {
			const { subscribeToFoundryTokenColorUpdates } = useFoundryVTTService();
			const onColor = vi.fn();
			const unsubscribe = subscribeToFoundryTokenColorUpdates(onColor);

			window.dispatchEvent(
				new MessageEvent('message', {
					data: { type: 'FOUNDRY_HEALTH_UPDATE', payload: { hp: { value: 1, max: 2 } } },
				}),
			);
			window.dispatchEvent(
				new MessageEvent('message', {
					data: { type: 'FOUNDRY_TOKEN_COLOR_UPDATE', color: 'purple' },
				}),
			);
			window.dispatchEvent(
				new MessageEvent('message', { data: { type: 'FOUNDRY_TOKEN_COLOR_UPDATE' } }),
			);

			expect(onColor).not.toHaveBeenCalled();
			unsubscribe();
		});
	});
});

function createCharacterInstance({
	currentHP,
	body,
}: {
	currentHP: number;
	body: number;
}): Character {
	return new Character({
		id: 'char-1',
		name: 'Test Character',
		attributes: { body, reflexes: 3, mind: 1, instinct: 2, presence: 1 },
		cards: [],
		ppHistory: [],
		goldHistory: [],
		equipment: [],
		modifiers: [],
		currentHP,
		tempHP: 0,
		currentLuck: 0,
		img: null,
		party: { partyId: null, ownerId: null },
		narrativeContext: { appearance: '', background: '', beliefs: '' },
		notes: [],
		languages: '',
		quickInfo: '',
		attacks: [],
		maxActiveCards: 3,
		version: 1,
		skills: [],
		customCards: [],
	});
}
