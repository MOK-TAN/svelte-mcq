export const load = async ({ locals: { supabase } }) => {
	const { data: sets, error } = await supabase
		.from('mcq_sets')
		.select('id, title, uploader_name, category, questions, is_pinned, play_count, created_at')
		.eq('status', 'approved')
		.order('is_pinned', { ascending: false })
		.order('created_at', { ascending: false });

	if (error) {
		console.error('library load error:', error);
		return { sets: [], error: error.message };
	}

	return { sets, error: null };
};