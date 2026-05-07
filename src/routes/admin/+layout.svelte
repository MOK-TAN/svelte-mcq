<script>
	import { page } from '$app/state';
	import { goto, invalidateAll } from '$app/navigation';
	import { supabase } from '$lib/supabase.js';

	let { children } = $props();

	const isLoginPage = $derived(page.url.pathname === '/admin/login');

	const navItems = [
		{ href: '/admin', label: 'DASHBOARD' },
		{ href: '/admin/pending', label: 'PENDING' },
		{ href: '/admin/sets', label: 'ALL SETS' },
		{ href: '/admin/upload', label: 'UPLOAD' },
		{ href: '/admin/bans', label: 'BANS' }
	];

	function isActive(href) {
		if (href === '/admin') return page.url.pathname === '/admin';
		return page.url.pathname.startsWith(href);
	}

	async function logout() {
    await fetch('/admin/logout', { method: 'POST' });
    goto('/admin/login');
}
</script>

{#if isLoginPage}
	{@render children()}
{:else}
	<div class="grid gap-6 md:grid-cols-[200px_1fr]">
		<aside class="space-y-2">
			<p class="kicker mb-3">ADMIN PANEL</p>
			{#each navItems as item}
				<a
					href={item.href}
					class="block px-3 py-2 font-mono text-xs uppercase tracking-widest border-2 transition-colors"
					style="
						border-color: var(--text);
						background: {isActive(item.href) ? 'var(--text)' : 'transparent'};
						color: {isActive(item.href) ? 'var(--bg)' : 'var(--text)'};
					"
				>
					{item.label}
				</a>
			{/each}
			<form method="POST" action="/admin/logout">
    <button type="submit" class="btn-danger w-full mt-4">LOGOUT</button>
</form>
		</aside>

		<div>
			{@render children()}
		</div>
	</div>
{/if}