import { fail } from '@sveltejs/kit';
import { validateQuizJson } from '$lib/utils/validateQuiz.js';

export const actions = {
	default: async ({ request, locals: { supabase } }) => {
		const fd = await request.formData();
		const title = (fd.get('title') || '').toString().trim();
		const uploader_name = (fd.get('uploader_name') || '').toString().trim();
		const category = (fd.get('category') || 'general').toString().trim() || 'general';
		const questionsRaw = (fd.get('questions') || '').toString();

		const fields = { title, uploader_name, category };

		if (!title) return fail(400, { ...fields, error: 'Title required.' });
		if (!uploader_name) return fail(400, { ...fields, error: 'Your name required.' });

		const result = validateQuizJson(questionsRaw);
		if (!result.valid) return fail(400, { ...fields, error: result.error });

		const { data: banned } = await supabase
			.from('banned_uploaders')
			.select('name')
			.eq('name', uploader_name)
			.maybeSingle();

		if (banned) {
			return fail(403, { ...fields, error: 'This uploader name is banned.' });
		}

		const { error: insertError } = await supabase.from('mcq_sets').insert({
			title,
			uploader_name,
			category,
			questions: result.data,
			status: 'pending'
		});

		if (insertError) {
			return fail(500, { ...fields, error: insertError.message });
		}

		return { success: true };
	}
};