<script>
	import { onMount } from 'svelte';
	import Chart from 'chart.js/auto';

	let { data } = $props();
	let canvas;
	let chartInstance;

	onMount(() => {
		const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
		const tickColor = isDark ? '#f5f5f5' : '#0a0a0a';

		chartInstance = new Chart(canvas, {
			type: 'bar',
			data: {
				labels: data.playsByDay.map((d) => {
					const dt = new Date(d.date);
					return `${dt.getMonth() + 1}/${dt.getDate()}`;
				}),
				datasets: [
					{
						data: data.playsByDay.map((d) => d.count),
						backgroundColor: '#ff3b30'
					}
				]
			},
			options: {
				responsive: true,
				maintainAspectRatio: false,
				plugins: { legend: { display: false } },
				scales: {
					y: {
						beginAtZero: true,
						ticks: { precision: 0, color: tickColor },
						grid: { color: 'rgba(128,128,128,0.2)' }
					},
					x: { ticks: { color: tickColor }, grid: { display: false } }
				}
			}
		});

		return () => chartInstance?.destroy();
	});
</script>

<section class="space-y-6">
	<div>
		<p class="kicker">ADMIN / DASHBOARD</p>
		<h2 class="display-sm mt-2">OVERVIEW</h2>
	</div>

	<div class="grid grid-cols-2 md:grid-cols-5 gap-3">
		<div class="card text-center !p-4">
			<p class="kicker">SETS</p>
			<p class="text-3xl mt-1" style="font-family: var(--font-display);">{data.stats.totalSets}</p>
		</div>
		<div class="card text-center !p-4">
			<p class="kicker" style="color: var(--success);">APPROVED</p>
			<p class="text-3xl mt-1" style="font-family: var(--font-display);">
				{data.stats.approvedSets}
			</p>
		</div>
		<div class="card text-center !p-4">
			<p class="kicker" style="color: var(--warn);">PENDING</p>
			<p class="text-3xl mt-1" style="font-family: var(--font-display);">
				{data.stats.pendingSets}
			</p>
		</div>
		<div class="card text-center !p-4">
			<p class="kicker">PLAYS</p>
			<p class="text-3xl mt-1" style="font-family: var(--font-display);">
				{data.stats.totalPlays}
			</p>
		</div>
		<div class="card text-center !p-4">
			<p class="kicker" style="color: var(--accent);">BANNED</p>
			<p class="text-3xl mt-1" style="font-family: var(--font-display);">
				{data.stats.bannedCount}
			</p>
		</div>
	</div>

	<div class="card">
		<p class="kicker mb-3">PLAYS — LAST 7 DAYS</p>
		<div style="height: 240px;">
			<canvas bind:this={canvas}></canvas>
		</div>
	</div>

	<div class="card">
		<p class="kicker mb-3">TOP 5 — MOST PLAYED</p>
		{#if data.topSets.length === 0}
			<p style="color: var(--muted);">No data yet.</p>
		{:else}
			<ol class="space-y-2">
				{#each data.topSets as set, i}
					<li
						class="flex justify-between items-center border-b py-2 gap-3"
						style="border-color: var(--border);"
					>
						<a href="/library/{set.id}" class="hover:underline truncate">
							<span class="font-mono mr-2" style="color: var(--muted);">{i + 1}.</span>
							<span class="uppercase" style="font-family: var(--font-display);">{set.title}</span>
							<span class="kicker ml-2">BY {set.uploader_name}</span>
						</a>
						<span class="badge whitespace-nowrap">{set.play_count} PLAYS</span>
					</li>
				{/each}
			</ol>
		{/if}
	</div>

	<div class="card">
		<div class="flex justify-between items-center mb-3">
			<p class="kicker">RECENT SUBMISSIONS</p>
			<a href="/admin/pending" class="kicker hover:underline">VIEW ALL →</a>
		</div>
		{#if data.recentSubmissions.length === 0}
			<p style="color: var(--muted);">Nothing pending.</p>
		{:else}
			<ul class="space-y-2">
				{#each data.recentSubmissions as sub}
					<li
						class="flex justify-between items-center border-b py-2 gap-3"
						style="border-color: var(--border);"
					>
						<div class="truncate">
							<span class="uppercase" style="font-family: var(--font-display);">{sub.title}</span>
							<span class="kicker ml-2">BY {sub.uploader_name}</span>
						</div>
						<span class="badge badge-pending whitespace-nowrap">PENDING</span>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</section>