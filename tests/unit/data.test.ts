import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { SITE } from '../../src/config';
import * as ai from '../../src/data/ai';
import { aiIntro, aiTools, aiWorkshop } from '../../src/data/ai';
import { articles } from '../../src/data/articles';
import { conferences } from '../../src/data/conferences';
import { education, languages } from '../../src/data/education';
import { jobs } from '../../src/data/experience';
import { beyondHeadline, beyondMosaic, family, hobbies } from '../../src/data/hobbies';
import { profile } from '../../src/data/profile';
import { projects } from '../../src/data/projects';
import { skills } from '../../src/data/skills';
import { TECH, isTechId, techIcon, techLogoFile, techLogoMask } from '../../src/lib/tech';
import { assetImage } from '../../src/lib/images';
import { yearsInPeriods } from '../../src/lib/years';

function walkLocalized(node: unknown, visit: (l: { en: string; sk?: string }) => void): void {
  if (Array.isArray(node)) return node.forEach((n) => walkLocalized(n, visit));
  if (node && typeof node === 'object') {
    const o = node as Record<string, unknown>;
    if (typeof o.en === 'string') return visit(o as { en: string; sk?: string });
    Object.values(o).forEach((v) => walkLocalized(v, visit));
  }
}

describe('tech registry', () => {
  test('every referenced tech id exists', () => {
    const all = [
      ...skills.core.map((s) => s.tech),
      ...skills.also.flatMap((g) => g.tech),
      ...skills.core.flatMap((c) => c.related ?? []),
      ...skills.learning,
      ...jobs.flatMap((j) => j.tech),
      ...projects.flatMap((p) => p.tech),
      ...aiTools.map((a) => a.tech),
    ];
    for (const id of all) expect(isTechId(id), id).toBe(true);
  });
  test('rejects unknown ids', () => {
    expect(isTechId('angluar')).toBe(false);
    expect(isTechId('')).toBe(false);
    expect(isTechId('toString')).toBe(false);
  });
  test('Angular uses the classic red shield logo', () => {
    for (const id of ['angular', 'angularjs', 'signals'] as const) expect(techLogoFile(id), id).toBe('tech/angular.svg');
    expect(() => assetImage('tech/angular.svg')).not.toThrow();
  });
  test('Java uses the coffee-cup logo, not the Duke mascot', () => {
    expect(techLogoFile('java')).toBe('tech/java.svg');
    expect(() => assetImage('tech/java.svg')).not.toThrow();
  });
  test('Codex uses the OpenAI knot as a theme-coloured mask', () => {
    expect(techLogoFile('codex')).toBe('tech/codex.png');
    expect(techLogoMask('codex')).toBe(true);
    expect(() => assetImage('tech/codex.png')).not.toThrow();
  });
  test('Junie uses its official logo file', () => {
    expect(techLogoFile('junie')).toBe('tech/junie.svg');
    expect(() => assetImage(techLogoFile('junie')!)).not.toThrow();
  });
  test('techIcon never throws and returns an svg path or null', () => {
    for (const id of Object.keys(TECH)) {
      const icon = techIcon(id as keyof typeof TECH);
      if (icon) expect(icon.svgPath.length).toBeGreaterThan(10);
    }
    expect(techIcon('angular')).not.toBeNull();
  });
});

describe('projects', () => {
  test('ids are unique', () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
  });
  test('own projects are ms-uikit and HomeTogether, in that order', () => {
    expect(projects.filter((p) => p.tier === 'own').map((p) => p.id)).toEqual(['ms-uikit', 'hometogether']);
  });
  test('six selected work projects', () => {
    expect(projects.filter((p) => p.tier === 'selected')).toHaveLength(6);
  });
  test('only Banking Platform is ongoing among work projects; the rest ended by 2026', () => {
    const ongoing = projects.filter((p) => p.tier !== 'own' && p.period.to === 'present').map((p) => p.id);
    expect(ongoing).toEqual(['banking-platform']);
    for (const id of ['dacoside-assessment', 'eduq', 'digital-coalition']) {
      expect(projects.find((p) => p.id === id)!.period.to, id).toBe(2026);
    }
  });
  test('no live demos yet', () => {
    expect(projects.some((p) => p.links?.demo)).toBe(false);
  });
  test('all CV projects are present', () => {
    const names = projects.map((p) => p.name);
    for (const n of [
      'DacoSiDe Assessment', 'Digital Coalition', 'EduQ', 'DocuArt Signer',
      'Central Economic System of Social Security', 'Central Integration Platform',
      'Internal Attendance and Tracking System', 'Banking Platform', 'Personal Data Management',
      'Military Social Security System', 'Business Register Demo',
      'Register of Records of Guaranteed Conversion', 'Healthcare provider portal', 'Pyjamas Academy',
    ]) expect(names, n).toContain(n);
  });
});

describe('content', () => {
  test('Java and Spring Boot count only active years (2017–2021, 2026–)', () => {
    const now = new Date('2026-12-03');
    for (const id of ['java', 'spring-boot'] as const) {
      const s = skills.core.find((c) => c.tech === id)!;
      expect(yearsInPeriods(s.periods, now), id).toBe(5);
    }
  });
  test('no Angular ecosystem group in "also"; RxJS/NgRx/Signals not listed there', () => {
    const all = skills.also.flatMap((g) => g.tech);
    for (const id of ['rxjs', 'ngrx', 'signals'] as const) expect(all).not.toContain(id);
    expect(skills.core.every((c) => !c.related)).toBe(true);
  });
  test('"also working with" is grouped, every group non-empty, no duplicates', () => {
    // UI and Backend first so they sit side by side; 6 groups fill two rows of three.
    expect(skills.also.map((g) => g.id)).toEqual(['ui', 'backend', 'data', 'testing', 'tools', 'other']);
    const all = skills.also.flatMap((g) => g.tech);
    expect(new Set(all).size).toBe(all.length);
    for (const g of skills.also) {
      expect(g.tech.length, g.id).toBeGreaterThan(0);
      expect(g.title.sk, g.id).toBeTruthy();
    }
    expect(skills.also.find((g) => g.id === 'other')!.tech).toContain('angularjs');
    for (const id of ['astro', 'javascript', 'jquery', 'freemarker', 'thymeleaf', 'rabbitmq', 'nx'] as const) {
      expect(all, id).toContain(id);
    }
  });
  test('classic Angular logo is cropped to the shield (no empty margin)', () => {
    const svg = readFileSync('src/assets/tech/angular.svg', 'utf8');
    expect(svg).toMatch(/viewBox="31 29 188 202"/);
  });
  test('core stack is Angular, TypeScript, Java, Spring Boot', () => {
    expect(skills.core.map((s) => s.tech)).toEqual(['angular', 'typescript', 'java', 'spring-boot']);
  });
  test('four jobs, newest first', () => {
    expect(jobs).toHaveLength(4);
    expect(jobs[0].companyId).toBe('pss');
    expect(jobs[0].period.to).toBe('present');
  });
  test('four conferences', () => {
    expect(conferences.map((c) => c.name)).toEqual([
      'NgRome 24', 'Angular Architecture Workshop', 'JSDays 26', 'AI workshop',
    ]);
  });
  test('seven hobbies; hiking and cooking have photos', () => {
    expect(hobbies.map((h) => h.id)).toEqual(['running', 'swimming', 'cycling', 'nordic-walking', 'hiking', 'cooking', 'learning']);
    expect(hobbies.filter((h) => h.photo).map((h) => h.id)).toEqual(['hiking', 'cooking']);
    expect(beyondMosaic).toEqual(['hiking', 'cooking', 'running']);
    expect(beyondHeadline.en).toMatch(/^Family first/);
  });
  test('AI section mentions the tools', () => {
    expect(aiTools.map((a) => a.name)).toEqual(['Claude Code', 'Junie', 'Codex', 'Cursor']);
    expect(aiTools.find((a) => a.name === 'Junie')!.text.en).toMatch(/PSS|current|daily/i);
    expect(aiWorkshop.en).toMatch(/Prague/);
    expect(aiWorkshop.sk).toMatch(/Prahe/);
    expect(Object.keys(ai)).not.toContain('aiExperiments');
    expect(JSON.stringify({ aiIntro, aiTools, aiWorkshop })).not.toMatch(/Ollama|Spring AI|locally|lokáln/i);
  });
  test('articles start empty', () => {
    expect(articles).toEqual([]);
  });
  test('real name is shown; contact data stays as placeholders', () => {
    // Michal approved publishing his name (2026-12-04). Contact data is still filled in by him only.
    expect(`${profile.degree} ${profile.firstName} ${profile.surname}`).toBe('Mgr. Michal Snopko');
    expect(SITE.email).toBe('hello@example.com');
    expect(JSON.stringify({ profile, SITE })).not.toMatch(/\+\d{3}/);
  });
  test('every Localized has non-empty English', () => {
    let count = 0;
    walkLocalized(
      { profile, jobs, projects, conferences, hobbies, family, education, languages, aiTools, aiIntro, aiWorkshop },
      (l) => { count++; expect(l.en.trim()).not.toBe(''); },
    );
    expect(count).toBeGreaterThan(50);
  });
});

describe('About pillars', () => {
  test('has four pillars in the agreed order', () => {
    expect(profile.about.pillars.map((p) => p.id)).toEqual(['lasting', 'lead', 'e2e', 'ai']);
  });
  test('headline carries a {years} token in both languages and lists fintech last', () => {
    const after = profile.about.headline.after;
    expect(after.en).toContain('{years}');
    expect(after.sk).toContain('{years}');
    expect(after.en.indexOf('fintech')).toBeGreaterThan(after.en.indexOf('education'));
  });
  test('does not mention Spring AI or Ollama', () => {
    expect(JSON.stringify(profile.about)).not.toMatch(/Spring AI|Ollama/);
  });
});

describe('testing skills', () => {
  test('JUnit and Mockito are listed before Cypress and Storybook', () => {
    const testing = skills.also.find((g) => g.id === 'testing')!;
    expect(testing.tech).toEqual(['junit', 'mockito', 'cypress', 'storybook']);
  });
});

test('tools group lists Maven and npm', () => {
  const tools = skills.also.find((g) => g.id === 'tools')!;
  expect(tools.tech).toEqual(['nx', 'npm', 'maven', 'docker', 'git', 'jenkins', 'sonarqube']);
});

describe('own projects tech and links', () => {
  const own = (id: string) => projects.find((p) => p.id === id)!;
  test('ms-uikit stack and GitHub link', () => {
    expect(own('ms-uikit').name).toBe('ms-uikit');
    expect(own('ms-uikit').tech).toEqual(['angular', 'typescript', 'tailwind', 'html', 'scss', 'claude-code', 'codex', 'playwright']);
    expect(own('ms-uikit').links?.github).toBe(`${SITE.links.github}/ms-uikit`);
  });
  test('hometogether stack, no link yet', () => {
    expect(own('hometogether').tech).toEqual([
      'angular', 'typescript', 'java', 'spring-boot', 'spring-ai', 'spring-security', 'ollama', 'claude-code',
      'mariadb', 'keycloak', 'docker', 'docker-swarm', 'docker-compose', 'kibana', 'openapi', 'rest-api',
      'codex', 'tailwind', 'html', 'scss',
    ]);
    expect(own('hometogether').links?.github).toBeUndefined();
  });
});

describe('Slovak texts approved by Michal (2026-12-04)', () => {
  const approved: [string, { en: string; sk?: string; skDraft?: boolean }, string][] = [
    ['pillar lasting', profile.about.pillars[0].text, 'Veľké Angular systémy s jasnou architektúrou, znovupoužiteľnými knižnicami komponentov a pravidelnými upgradmi, vďaka ktorým dlhé roky dobre fungujú.'],
    ['pillar lead', profile.about.pillars[1].text, 'Viedol som frontendové tímy: mentoring vývojárov, code review a koordinácia s UX a backendom, aby tím dodával ako celok.'],
    ['pillar e2e title', profile.about.pillars[2].title, 'Od frontendu po backend'],
    ['Claude Code', aiTools.find((x) => x.name === 'Claude Code')!.text, 'Agentické programovanie v termináli: plánovanie, refaktoring a vývoj podľa špecifikácie.'],
    ['Junie', aiTools.find((x) => x.name === 'Junie')!.text, 'Môj každodenný AI agent v PSS — pracuje priamo v IntelliJ IDEA a WebStorme s Java aj Angular kódom.'],
    ['AI workshop', aiWorkshop, 'Absolvoval som 5-dňový workshop v Prahe o agentickom vývoji s AI so zameraním na Specification-Driven Development (SDD).'],
    ['Business Register', projects.find((p) => p.id === 'business-register-demo')!.summary, 'Proof of concept nového slovenského Obchodného registra vo forme progresívnej webovej aplikácie (PWA).'],
    ['Healthcare portal', projects.find((p) => p.id === 'healthcare-provider-portal')!.summary, 'Dashboard a elektronická schránka zdravotnej poisťovne pre poskytovateľov zdravotnej starostlivosti (Liferay portlety).'],
    ['Angular workshop', conferences.find((c) => c.name === 'Angular Architecture Workshop')!.takeaway!, 'Praktický workshop o škálovateľnej architektúre Angular aplikácií: štruktúra feature modulov, state patterny, hranice závislostí a udržiavateľnosť.'],
    ['AI workshop conf', conferences.find((c) => c.name === 'AI workshop')!.takeaway!, '5-dňový workshop o vývoji s AI v agentickom režime so zameraním na Specification-Driven Development.'],
    ['beyond headline', beyondHeadline, 'Na prvom mieste rodina. Potom hory, kuchyňa a veľa zvedavosti.'],
    ['family', family, 'Mimo práce som rodinný typ. Keď neprogramujem, nájdete ma pri behu (rád sa zúčastňujem aj pretekov a iných bežeckých podujatí), na túre alebo v kuchyni — a stále sa učím niečo nové.'],
    ['swimming', hobbies.find((h) => h.id === 'swimming')!.text, 'Pár dĺžok v bazéne ako reset po dlhom dni.'],
  ];
  for (const [name, text, sk] of approved) {
    test(name, () => {
      expect(text.sk).toBe(sk);
      expect(text.skDraft).toBeFalsy();
    });
  }
  test('family text mentions races and running events in English too', () => {
    expect(family.en).toMatch(/races and other running events/);
  });
});
