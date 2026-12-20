export const contactEmail = 'kalnazar.sayat@gmail.com';

export function mailtoHref(subject: string): string {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
}
