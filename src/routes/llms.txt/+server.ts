import { SITE_URL, EMAIL, LINKEDIN_URL, BOOKING_URL } from '$lib/site';
import { stages, extras, capabilities, pricing, faqs, cases, otherWork, timeline, testimonials } from '$lib/content';
import { casePages, regions, articles } from '$lib/pages';

// /llms.txt: a plain-text summary of the site for AI assistants and LLM crawlers (llmstxt.org).
// Generated at build time from the same content as the pages, so it cannot fall behind them.
// Only the summary paragraph below is written here; everything else comes from content.ts and pages.ts.
export const prerender = true;

export function GET() {
	const base = SITE_URL.replace(/\/$/, '');
	const url = (path: string) => `${base}${path}`;
	const pageFor = (id: string) => casePages.find((p) => p.id === id);

	const lines: string[] = [
		'# Edward Batt: operational requirements, turned into working systems',
		'',
		'> Edward Batt helps businesses understand how work actually happens, identify what is breaking down, then design and build the system that fixes it: process, software, integration, automation and practical AI. Former CTO and COO, with 30+ years of international operational and executive experience across Asia-Pacific, the Middle East, Africa and beyond. He does the operational analysis and the technical implementation himself, which is the whole of a digital transformation: understanding how a business operates, and building the technology that changes it. He works with organisations across Asia-Pacific, the Middle East and Europe, remotely or on site, in English, Bahasa Indonesia and Malay.',
		'',
		'Descriptions below are taken from the website and are written in Edward’s own words (first person).',
		'',
		'## Services: the full lifecycle, or any part of it',
		'',
		...stages.map((s, i) => `${i + 1}. ${s.name} (${s.price}, ${s.when.toLowerCase()}): ${s.happens}`),
		'',
		'Engagements that can be taken on their own:',
		'',
		...extras.map((x) => `- ${x.title}: ${x.body}`),
		'',
		'How I build:',
		'',
		...capabilities.map((c) => `- ${c.title}: ${c.body}`),
		'',
		'Pricing:',
		'',
		...pricing.map((p) => `- ${p.region}: ${p.range}. ${p.note}.`),
		'',
		'## Case studies',
		''
	];

	for (const c of cases) {
		const p = pageFor(c.id);
		lines.push(`### ${c.title}`, '');
		if (p) lines.push(`${url(`/work/${p.slug}/`)}`, '');
		const status = c.status && !c.client.toLowerCase().includes(c.status.toLowerCase()) ? ` (${c.status})` : '';
		lines.push(`${c.client}${status}.`, '', `Problem: ${c.problem}`, '');
		lines.push(...c.did.map((d) => `- ${d}`), '');
		if (p?.role) lines.push(`Role: ${p.role}`);
		if (p?.stack) lines.push(`Built with: ${p.stack}`);
		lines.push(`Outcome: ${c.outcome}${c.outcomeFigure ? ` (${c.outcomeFigure} ${c.outcomeLabel})` : ''}.`);
		if (p?.repo) lines.push(`Source: ${p.repo}`);
		lines.push('');
	}

	lines.push(
		'### Other work',
		'',
		...otherWork.map((w) => `- ${w.name}: ${w.body}`),
		'',
		'## What clients say',
		'',
		...testimonials.map((t) => `- ${t.name}, ${t.role}: “${t.quote}”`),
		'',
		'## Background',
		'',
		...timeline.map((t) => `- ${t.years}: ${t.role}, ${t.org}`),
		'',
		'## Common questions',
		'',
		...faqs.map((f) => `- ${f.q} ${f.a}`),
		'',
		'## Pages',
		'',
		`- [Home](${url('/')})`,
		`- [Services](${url('/services/')}): the lifecycle, engagements, pricing and common questions`,
		`- [Work](${url('/work/')}): all case studies`,
		...casePages.map((p) => `  - [${p.title}](${url(`/work/${p.slug}/`)})`),
		`- [About](${url('/about/')})`,
		...regions.map((r) => `- [${r.name}](${url(`/regions/${r.slug}/`)}): ${r.description}`),
		`- [Insights](${url('/insights/')})`,
		...articles.map((a) => `  - [${a.title}](${url(`/insights/${a.slug}/`)}): ${a.description}`),
		`- [Contact](${url('/contact/')})`,
		'',
		'## Contact',
		'',
		`- Website: ${url('/')}`,
		`- Email: ${EMAIL}`,
		...(BOOKING_URL ? [`- Book a free 20-minute call: ${BOOKING_URL}`] : []),
		`- LinkedIn: ${LINKEDIN_URL}`,
		''
	);

	return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
