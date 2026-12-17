export const contact = {
  email: 'contact@evc-conseil.fr',
  linkedin: 'https://www.linkedin.com/in/franckmartin14/',
};

// OSForms endpoint receiving the contact form. The honeypot name must match
// the "Honeypot Field Name" setting of the form in the OSForms dashboard.
// TODO: replace with the EVC Conseil form endpoint once it is created.
export const osforms = {
  endpoint: 'https://osforms.com/api/v1/f/EVC_CONSEIL_FORM_ID',
  honeypot: '_gotcha',
};

export const navigation = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Ressources', href: '/ressources/' },
];

export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
