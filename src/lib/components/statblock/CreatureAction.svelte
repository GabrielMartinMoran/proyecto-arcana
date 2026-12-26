<script lang="ts">
	import type { CreatureTrait } from '$lib/types/creature';
	import InlineRollText from './InlineRollText.svelte';

	type Props = { action: CreatureTrait; rollTitle: string };
	let { action, rollTitle }: Props = $props();
	let usesLabel = $derived(formatUsesLabel(action.uses));

	function formatUsesLabel(uses: CreatureTrait['uses']): string | null {
		if (!uses || uses.qty === null || !Number.isInteger(uses.qty) || uses.qty <= 0) return null;
		const { type, qty } = uses;
		switch (type) {
			case 'RELOAD':
				return `Recarga ${qty}+`;
			case 'USES':
				return `${qty} ${qty === 1 ? 'uso' : 'usos'}`;
			case 'DAY':
				return `${qty} por día`;
			case 'LONG_REST':
				return `${qty} por descanso largo`;
			default:
				return null;
		}
	}
</script>

<div class="action">
	<strong>{action.name}{usesLabel ? ` (${usesLabel})` : ''}:</strong>
	<span>
		<InlineRollText text={action.detail} {rollTitle} />
	</span>
</div>
