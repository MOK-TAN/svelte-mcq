<script>
	import { theme } from '$lib/stores/theme.svelte.js';
	import { page } from '$app/state';

	let { user = null } = $props();

	const isAdminRoute = $derived(page.url.pathname.startsWith('/admin'));
</script>

<header
	class="flex items-center justify-between border-b-2 px-4 py-4 md:px-8"
	style="border-color: var(--text); background: var(--bg);"
>
	<a href="/" class="font-bold text-xl tracking-tight" style="font-family: var(--font-display);">
		MCQ<span style="color: var(--accent);">//</span>QUIZ
	</a>

	<nav class="hidden md:flex items-center gap-6 font-mono text-xs uppercase tracking-widest">
		<a href="/library" class="hover:underline">Library</a>
		<a href="/submit" class="hover:underline">Submit</a>
		<a href="/local" class="hover:underline">Local</a>
		{#if user}
			<a href="/admin" class="hover:underline" style="color: var(--accent);">Admin</a>
		{/if}
	</nav>

	<div class="flex items-center gap-2">
		<button
			onclick={() => theme.toggle()}
			class="border-2 px-3 py-1 font-mono text-xs uppercase tracking-widest cursor-pointer"
			style="border-color: var(--text); color: var(--text);"
			aria-label="Toggle theme"
		>
			{theme.value === 'dark' ? 'LIGHT' : 'DARK'}
		</button>
	</div>
</header>

<!-- Mobile nav -->
<nav
	class="flex md:hidden items-center justify-around border-b-2 py-2 font-mono text-xs uppercase tracking-widest"
	style="border-color: var(--text); background: var(--bg);"
>
	<a href="/library">Library</a>
	<a href="/submit">Submit</a>
	<a href="/local">Local</a>
	{#if user}
		<a href="/admin" style="color: var(--accent);">Admin</a>
	{/if}
</nav>