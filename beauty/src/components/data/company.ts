export const company = {
  name: 'Hexon Technical Services',
  email: 'hexontechnicalservices@gmail.com',
  whatsapp: 'https://wa.me/256393662244',
  phones: ['+256 393 662244', '+256 200 904538', '+256 706 933096'],
};

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;

export const categories = ['All', 'Solar', 'Security', 'Electrical', 'Civil'] as const;
export type Category = (typeof categories)[number];
