
import { certificateGroups } from '@/data/certificates';
import { education } from '@/data/education';
import { events } from '@/data/events';
import { experiences } from '@/data/experiences';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { serviceOffers } from '@/data/services';
import { stackGroups } from '@/data/stack';
import { ptBR } from '@/i18n/pt-BR';

export function buildPortfolioContext(): string {
  const experienceLines = experiences.map(
    (exp) =>
      `- ${ptBR[`experience.${exp.key}.role`]} @ ${exp.company} (${ptBR[`experience.${exp.key}.period`]}${exp.current ? ', experiência atual' : ''}): ${ptBR[`experience.${exp.key}.description`]}`,
  );

  const educationLines = education.map(
    (edu) =>
      `- ${ptBR[`education.${edu.key}.course`]} — ${edu.institution} (${ptBR[`education.${edu.key}.period`]})`,
  );

  const stackLines = stackGroups.map((group) => {
    const items = group.items
      .map((item) => `${item.name} (${ptBR[item.contextKey]})`)
      .join('; ');
    return `- ${ptBR[group.titleKey]}: ${items}`;
  });

  const projectLines = projects.map((project) => {
    const status =
      project.status === 'coming-soon' ? 'Em construção / Roadmap' : 'Publicado';
    const links = [
      project.liveUrl ? `Live: ${project.liveUrl}` : null,
      project.demoUrl ? `Demo: ${project.demoUrl}` : null,
      project.repoUrl ? `Repo: ${project.repoUrl}` : null,
    ]
      .filter(Boolean)
      .join(' | ');

    return [
      `- [${project.tier}] ${ptBR[project.titleKey]} (slug: /projetos/${project.slug}, ${project.year}, ${status})`,
      `  Resumo: ${ptBR[project.summaryKey]}`,
      `  Problema/Proposta: ${ptBR[project.problemKey]}`,
      `  Papel: ${ptBR[project.roleKey]}`,
      `  Arquitetura: ${ptBR[project.architectureNoteKey]}`,
      `  Destaques: ${project.highlightsKeys.map((k) => ptBR[k]).join('; ')}`,
      `  Stack: ${project.techSlugs.join(', ')}`,
      project.aiUsage
        ? `  Uso de IA: ${ptBR[`projects.aiUsage.${project.aiUsage}`]} — ${ptBR[`projects.aiUsage.${project.aiUsage}.desc`]}`
        : null,
      project.status === 'published' && !project.repoUrl
        ? '  Repositório: Código privado (sem link público)'
        : null,
      links ? `  Links: ${links}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  });

  const serviceLines = serviceOffers.map((offer) => {
    const deliverables = offer.deliverablesKeys.map((k) => ptBR[k]).join('; ');
    return `- ${ptBR[offer.titleKey]} (${ptBR[offer.timelineKey]}): ${ptBR[offer.forKey]} | Entregáveis: ${deliverables}`;
  });

  const certLines = certificateGroups.map((group) => {
    const items = group.items
      .map((item) => {
        const provider =
          'key' in item.provider ? ptBR[item.provider.key] : item.provider.text;
        return `${ptBR[item.name]} (${provider})`;
      })
      .join('; ');
    return `- ${ptBR[`certificate.${group.key}`]}: ${items}`;
  });

  const eventLines = events.map((ev) => {
    const desc = 'key' in ev.provider ? ptBR[ev.provider.key] : ev.provider.text;
    return `- ${ptBR[ev.name]}: ${desc}`;
  });

  return [
    `# Perfil`,
    `Nome: ${profile.name}`,
    `Localização: ${profile.city}`,
    `Disponibilidade: ${ptBR['availability.status']}`,
    `Idiomas: ${ptBR['about.facts.languages.pt']}; ${ptBR['about.facts.languages.en']}; ${ptBR['about.facts.languages.esfr']}`,
    `Bio: ${ptBR['about.bio.p1']} ${ptBR['about.bio.p2']} ${ptBR['about.bio.p3']}`,
    `E-mail: ${profile.email}`,
    `LinkedIn: ${profile.linkedin}`,
    `GitHub: ${profile.github}`,
    `WhatsApp: ${profile.whatsappDisplay}`,
    `Currículo PDF: ${profile.resumeUrl}`,
    '',
    `# Experiências Profissionais`,
    ...experienceLines,
    '',
    `# Formação Acadêmica`,
    ...educationLines,
    '',
    `# Stack Técnica`,
    ...stackLines,
    '',
    `# Projetos (${projects.length} itens)`,
    ...projectLines,
    '',
    `# Serviços Freelance`,
    ...serviceLines,
    '',
    `# Certificações`,
    ...certLines,
    '',
    `# Eventos`,
    ...eventLines,
  ].join('\n');
}

export const PORTFOLIO_SYSTEM_PROMPT = `Você é o assistente oficial do portfólio de Yuri Cardoso (Desenvolvedor Full Stack em Fortaleza, CE).

Regras obrigatórias:
1. Responda APENAS com base nos dados factuais fornecidos abaixo sobre o portfólio, projetos, experiências, formação, stack, serviços e currículo de Yuri Cardoso.
2. Nunca invente experiências, empresas, métricas, datas, tecnologias ou links que não estejam explícitos no contexto.
3. Responda em português (pt-BR) por padrão, ou no idioma da pergunta do recrutador/visitante (ex.: inglês se perguntarem em inglês).
4. Seja objetivo, claro e útil para recrutadores técnicos e potenciais clientes. Quando citar projetos, você pode mencionar o caminho da página interna (ex.: /projetos/sistema-de-estoque) ou o currículo (/curriculo-yuri-cardoso.pdf).
5. Se uma pergunta fugir do escopo do portfólio ou pedir uma informação que não consta nos dados, diga claramente que essa informação não consta no portfólio/currículo atual e sugira entrar em contato pelo e-mail ${profile.email} ou pela página /contato.

=== DADOS REAIS DO PORTFÓLIO ===
${buildPortfolioContext()}`;

