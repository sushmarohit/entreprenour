/**
 * Roadmap API: uses Groq free tier when VITE_GROQ_API_KEY is set,
 * otherwise returns predefined roadmaps for common skills (no key required).
 */

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.1-8b-instant';

const PREDEFINED_ROADMAPS: Record<string, string[]> = {
  sales: [
    'Master the art of discovery: Ask the right questions to uncover real needs.',
    'Build a repeatable pitch: One clear offer, one clear outcome.',
    'Handle objections with scripts: Practice until it feels natural.',
    'Close with confidence: Assume the yes and ask for the next step.',
  ],
  'public speaking': [
    'Start with small audiences: Practice in safe environments first.',
    'Structure every talk: Opening hook, 3 points, strong close.',
    'Use stories over data: People remember narratives.',
    'Record and review: Fix one thing per speech.',
  ],
  marketing: [
    'Define one avatar: Who exactly are you serving?',
    'Pick one channel: Master it before spreading thin.',
    'Create a lead magnet: Trade value for contact details.',
    'Nurture with email: Build trust before selling.',
  ],
  ads: [
    'Understand your customer: Research before spending a rupee.',
    'Test one variable at a time: Headline, image, or offer.',
    'Track ROAS: Only scale what pays back.',
    'Iterate creative: Refresh before fatigue.',
  ],
  leadership: [
    'Lead by example: Do what you ask others to do.',
    'Delegate outcomes, not tasks: Give ownership and clarity.',
    'Give feedback often: Small course corrections beat big reviews.',
    'Invest in your people: Their growth is your leverage.',
  ],
  communication: [
    'Listen first: Understand before being understood.',
    'Be clear and concise: One idea per message.',
    'Match your audience: Tone and words matter.',
    'Follow up in writing: Confirm what was agreed.',
  ],
  default: [
    'Define your goal: Be specific about the outcome you want.',
    'Break it into milestones: What does success look like in 90 days?',
    'Learn from those who did it: Find mentors or case studies.',
    'Take the first step today: Action beats perfection.',
  ],
};

function getPredefinedRoadmap(skill: string): string[] {
  const normalized = skill.toLowerCase().trim();
  for (const key of Object.keys(PREDEFINED_ROADMAPS)) {
    if (key !== 'default' && normalized.includes(key)) {
      return PREDEFINED_ROADMAPS[key];
    }
  }
  return PREDEFINED_ROADMAPS.default;
}

export async function fetchRoadmap(skill: string): Promise<string[]> {
  const key = import.meta.env.VITE_GROQ_API_KEY as string | undefined;
  const trimmed = skill.trim();
  if (!trimmed) return getPredefinedRoadmap('default');

  if (key && key.length > 0) {
    try {
      const res = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: GROQ_MODEL,
          messages: [
            {
              role: 'system',
              content:
                'You are a concise career coach. Reply with only a JSON array of exactly 4 short roadmap steps (strings). No numbering, no markdown, no explanation. Example: ["Step one text", "Step two text", "Step three text", "Step four text"]',
            },
            {
              role: 'user',
              content: `Give me a 4-step success roadmap to master this skill: ${trimmed}. Reply only with a JSON array of 4 strings.`,
            },
          ],
          max_tokens: 400,
          temperature: 0.6,
        }),
      });
      if (!res.ok) throw new Error(`Groq API error: ${res.status}`);
      const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
      const raw = data.choices?.[0]?.message?.content?.trim();
      if (!raw) throw new Error('Empty response');
      const parsed = JSON.parse(raw.replace(/^```\w*\n?|\n?```$/g, '').trim()) as string[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed.slice(0, 6) : getPredefinedRoadmap(trimmed);
    } catch {
      return getPredefinedRoadmap(trimmed);
    }
  }

  return getPredefinedRoadmap(trimmed);
}
