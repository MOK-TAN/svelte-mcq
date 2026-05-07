import { fail } from '@sveltejs/kit';

export const load = async ({ locals: { supabase } }) => {
	const { data: sets, error } = await supabase
		.from('mcq_sets')
		.select('id, title, uploader_name, category, status, is_pinned, play_count, created_at')
		.order('is_pinned', { ascending: false })
		.order('created_at', { ascending: false });

	return { sets: sets || [], error: error?.message || null };
};

export const actions = {
	togglePin: async ({ request, locals: { supabase } }) => {
		const fd = await request.formData();
		const id = fd.get('id')?.toString();
		const pinned = fd.get('pinned') === 'true';
		if (!id) return fail(400, { error: 'Missing id.' });

		const { error } = await supabase
			.from('mcq_sets')
			.update({ is_pinned: !pinned })
			.eq('id', id);

		if (error) return fail(500, { error: error.message });
		return { success: !pinned ? 'Pinned.' : 'Unpinned.' };
	},
	delete: async ({ request, locals: { supabase } }) => {
		const fd = await request.formData();
		const id = fd.get('id')?.toString();
		if (!id) return fail(400, { error: 'Missing id.' });

		const { error } = await supabase.from('mcq_sets').delete().eq('id', id);

		if (error) return fail(500, { error: error.message });
		return { success: 'Deleted.' };
	}
};