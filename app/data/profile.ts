import type { Profile } from '~/types/content'

export const profile: Profile = {
  name: 'Soufiane Namouhi',
  firstName: 'Soufiane',
  monogram: 'SN',
  title: 'Front-End Developer',
  location: 'Casablanca, Morocco',
  timezone: 'Africa/Casablanca',
  company: 'KAY Technology',
  yearsOfExperience: '3+',
  education: 'Diplôme de Technicien Spécialisé (DTS), Bac+2 — 2021',
  availability: {
    show: false,
    label: 'Open to new opportunities',
  },
  cvUrl: '/documents/cv-soufiane-namouhi.pdf',
  cvFrenchUrl: '/documents/cv-soufiane-namouhi-fr.pdf',
  portraitUrl: '/images/portrait.png',
  social: {
    email: 'soufiane.1nmh@gmail.com',
    github: null, // PLACEHOLDER — e.g. 'https://github.com/username'
    linkedin: 'https://www.linkedin.com/in/namouhi-soufiane-192b1735a/',
  },
}
