import { PUBLIC_SUPABASE_URL, PUBLIC_ADMIN_EMAIL } from '$env/static/public';

export const load = async ({ locals: { supabase, safeGetSession } }) => {
	const checks = [];

	// 1. Env vars
	checks.push({
		name: 'PUBLIC_SUPABASE_URL',
		ok: !!PUBLIC_SUPABASE_URL,
		detail: PUBLIC_SUPABASE_URL || 'MISSING'
	});
	checks.push({
		name: 'PUBLIC_ADMIN_EMAIL',
		ok: !!PUBLIC_ADMIN_EMAIL,
		detail: PUBLIC_ADMIN_EMAIL || 'MISSING'
	});

	// 2. Each table
	for (const table of ['mcq_sets', 'banned_uploaders', 'flagged_uploaders', 'play_logs']) {
		const { count, error } = await supabase
			.from(table)
			.select('*', { count: 'exact', head: true });
		checks.push({
			name: `Table: ${table}`,
			ok: !error,
			detail: error ? error.message : `${count} rows`
		});
	}

	// 3. RPC function
	const { error: rpcError } = await supabase.rpc('increment_play_count', {
		set_uuid: '00000000-0000-0000-0000-000000000000'
	});
	checks.push({
		name: 'RPC: increment_play_count',
		ok: !rpcError,
		detail: rpcError ? rpcError.message : 'callable'
	});

	// 4. Auth session
	const { user } = await safeGetSession();
	checks.push({
		name: 'Auth session',
		ok: true,
		detail: user ? `Logged in as ${user.email}` : 'Not logged in (this is fine)'
	});

	return { checks };
};