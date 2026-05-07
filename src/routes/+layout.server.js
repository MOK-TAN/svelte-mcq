export const load = async ({ locals: { supabase } }) => {
	const { data: previewSets } = await supabase
		.from('mcq_sets')
		.select('id, title, uploader_name, category, questions, is_pinned, play_count')
		.eq('status', 'approved')
		.order('is_pinned', { ascending: false })
		.order('created_at', { ascending: false })
		.limit(6);

	return { previewSets: previewSets || [] };
};