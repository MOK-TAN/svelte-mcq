export function validateQuizJson(rawText) {
	let data;
	try {
		data = typeof rawText === 'string' ? JSON.parse(rawText) : rawText;
	} catch (e) {
		return { valid: false, error: 'Invalid JSON syntax. ' + e.message };
	}

	if (!Array.isArray(data)) {
		return { valid: false, error: 'Top-level value must be an ARRAY of question objects.' };
	}
	if (data.length === 0) {
		return { valid: false, error: 'Array is empty. Add at least one question.' };
	}

	for (let i = 0; i < data.length; i++) {
		const q = data[i];
		const where = `Q${i + 1}`;

		if (typeof q.question !== 'string' || q.question.trim() === '') {
			return { valid: false, error: `${where}: "question" must be a non-empty string.` };
		}
		if (!Array.isArray(q.options) || q.options.length !== 4) {
			return { valid: false, error: `${where}: "options" must be an array of exactly 4 strings.` };
		}
		if (q.options.some((o) => typeof o !== 'string')) {
			return { valid: false, error: `${where}: every option must be a string.` };
		}
		if (
			typeof q.correctIndex !== 'number' ||
			!Number.isInteger(q.correctIndex) ||
			q.correctIndex < 0 ||
			q.correctIndex > 3
		) {
			return { valid: false, error: `${where}: "correctIndex" must be an integer 0–3.` };
		}
		if (typeof q.explanation !== 'string' || q.explanation.trim() === '') {
			return { valid: false, error: `${where}: "explanation" must be a non-empty string.` };
		}
	}

	return { valid: true, error: '', data };
}

export const SAMPLE_JSON = `[
  {
    "question": "What is 2 + 2?",
    "options": ["3", "4", "5", "6"],
    "correctIndex": 1,
    "explanation": "2 + 2 equals 4."
  },
  {
    "question": "Capital of Nepal?",
    "options": ["Pokhara", "Kathmandu", "Lalitpur", "Bhaktapur"],
    "correctIndex": 1,
    "explanation": "Kathmandu is Nepal's capital."
  }
]`;