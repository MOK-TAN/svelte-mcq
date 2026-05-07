export const load = async ({ locals: { supabase } }) => {
	const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

	const [
		totalSetsRes,
		approvedSetsRes,
		pendingSetsRes,
		totalPlaysRes,
		bannedCountRes,
		topSetsRes,
		recentSubmissionsRes,
		recentPlaysRes
	] = await Promise.all([
		supabase.from('mcq_sets').select('*', { count: 'exact', head: true }),
		supabase.from('mcq_sets').select('*', { count: 'exact', head: true }).eq('status', 'approved'),
		supabase.from('mcq_sets').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
		supabase.from('play_logs').select('*', { count: 'exact', head: true }),
		supabase.from('banned_uploaders').select('*', { count: 'exact', head: true }),
		supabase
			.from('mcq_sets')
			.select('id, title, uploader_name, play_count')
			.eq('status', 'approved')
			.order('play_count', { ascending: false })
			.limit(5),
		supabase
			.from('mcq_sets')
			.select('id, title, uploader_name, created_at')
			.eq('status', 'pending')
			.order('created_at', { ascending: false })
			.limit(5),
		supabase.from('play_logs').select('played_at').gte('played_at', sevenDaysAgo)
	]);

	// Bucket plays by day for last 7 days
	const days = [];
	const now = new Date();
	for (let i = 6; i >= 0; i--) {
		const d = new Date(now);
		d.setDate(d.getDate() - i);
		d.setHours(0, 0, 0, 0);
		days.push({ date: d.toISOString().split('T')[0], count: 0 });
	}

	if (recentPlaysRes.data) {
		for (const log of recentPlaysRes.data) {
			const day = log.played_at.split('T')[0];
			const bucket = days.find((d) => d.date === day);
			if (bucket) bucket.count++;
		}
	}

	return {
		stats: {
			totalSets: totalSetsRes.count || 0,
			approvedSets: approvedSetsRes.count || 0,
			pendingSets: pendingSetsRes.count || 0,
			totalPlays: totalPlaysRes.count || 0,
			bannedCount: bannedCountRes.count || 0
		},
		topSets: topSetsRes.data || [],
		recentSubmissions: recentSubmissionsRes.data || [],
		playsByDay: days
	};
};