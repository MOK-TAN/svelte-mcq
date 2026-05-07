import { error } from '@sveltejs/kit';

export const load = async ({ params, locals: { supabase } }) => {
	const { data: set, error: dbError } = await supabase
		.from('mcq_sets')
		.select('id, title, uploader_name, category, questions, status')
		.eq('id', params.id)
		.eq('status', 'approved')
		.single();

	if (dbError || !set) {
		throw error(404, 'Quiz set not found');
	}

	return { set };
};