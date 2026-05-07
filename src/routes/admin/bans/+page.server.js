import { fail } from '@sveltejs/kit';

export const load = async ({ locals: { supabase } }) => {
	const [bansRes, flagsRes] = await Promise.all([
		supabase.from('banned_uploaders').select('*').order('banned_at', { ascending: false }),
		supabase.from('flagged_uploaders').select('*').order('flagged_at', { ascending: false })
	]);

	return {
		bans: bansRes.data || [],
		flags: flagsRes.data || []
	};
};

export const actions = {
	ban: async ({ request, locals: { supabase, safeGetSession } }) => {
		const { user } = await safeGetSession();
		const fd = await request.formData();
		const name = (fd.get('name') || '').toString().trim();
		const reason = (fd.get('reason') || '').toString().trim() || null;
		if (!name) return fail(400, { error: 'Name required.' });

		const { error } = await supabase
			.from('banned_uploaders')
			.insert({ name, reason, banned_by: user?.id || null });
		if (error) return fail(500, { error: error.message });
		return { success: `${name} banned.` };
	},
	unban: async ({ request, locals: { supabase } }) => {
		const fd = await request.formData();
		const id = fd.get('id')?.toString();
		if (!id) return fail(400, { error: 'Missing id.' });
		const { error } = await supabase.from('banned_uploaders').delete().eq('id', id);
		if (error) return fail(500, { error: error.message });
		return { success: 'Unbanned.' };
	},
	flag: async ({ request, locals: { supabase, safeGetSession } }) => {
		const { user } = await safeGetSession();
		const fd = await request.formData();
		const name = (fd.get('name') || '').toString().trim();
		const reason = (fd.get('reason') || '').toString().trim() || null;
		if (!name) return fail(400, { error: 'Name required.' });

		const { error } = await supabase
			.from('flagged_uploaders')
			.insert({ name, reason, flagged_by: user?.id || null });
		if (error) return fail(500, { error: error.message });
		return { success: `${name} flagged.` };
	},
	unflag: async ({ request, locals: { supabase } }) => {
		const fd = await request.formData();
		const id = fd.get('id')?.toString();
		if (!id) return fail(400, { error: 'Missing id.' });
		const { error } = await supabase.from('flagged_uploaders').delete().eq('id', id);
		if (error) return fail(500, { error: error.message });
		return { success: 'Unflagged.' };
	}
};