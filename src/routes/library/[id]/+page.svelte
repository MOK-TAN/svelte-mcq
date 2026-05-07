<script>
	import QuizPlayer from '$lib/components/QuizPlayer.svelte';
	import { supabase } from '$lib/supabase.js';

	let { data } = $props();

	async function handleComplete(score, total) {
		try {
			await supabase.rpc('increment_play_count', { set_uuid: data.set.id });
			await supabase.from('play_logs').insert({
				set_id: data.set.id,
				score,
				total
			});
		} catch (e) {
			console.error('play log error', e);
		}
	}
</script>

<section class="space-y-6">
	<div class="flex items-center justify-between gap-4">
		<a href="/library" class="kicker hover:underline">← LIBRARY</a>
		<span class="kicker">{(data.set.category || 'general').toUpperCase()}</span>
	</div>

	<QuizPlayer
		questions={data.set.questions}
		title="{data.set.title} — BY {data.set.uploader_name}"
		onComplete={handleComplete}
	/>
</section>