import ptBr from 'utils/locales/pt-br.json';

const CATALOG: Record<string, string> = ptBr;

export function getLocalizedMessage(id: string, values?: Record<string, string>): string {
  const template = CATALOG[id] ?? id;
  return Object.entries(values ?? {}).reduce((message, [key, value]) => message.replaceAll(`{${key}}`, value), template);
}
