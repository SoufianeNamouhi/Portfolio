import { french } from '~/data/locales/fr'
import {
  frenchExperience,
  frenchProjects,
  frenchTechnologies,
  frenchTechnologyGroups,
} from '~/data/locales/fr-content'
import { profile } from '~/data/profile'
import type { ExperienceEntry, Project, Technology } from '~/types/content'

export type PortfolioLanguage = 'en' | 'fr'

export function useLocale() {
  const locale = useState<PortfolioLanguage>('portfolio-language', () => {
    const preference = useCookie<PortfolioLanguage>('portfolio-language')
    return preference.value === 'fr' ? 'fr' : 'en'
  })
  const isFrench = computed(() => locale.value === 'fr')
  const cvUrl = computed(() => (isFrench.value && profile.cvFrenchUrl) || profile.cvUrl)

  function t(english: string) {
    return (isFrench.value && french[english]) || english
  }

  function localizeProject(project: Project): Project {
    const translation = isFrench.value && frenchProjects[project.slug]
    return translation ? { ...project, ...translation } : project
  }

  function localizeExperience(entry: ExperienceEntry): ExperienceEntry {
    const translation = isFrench.value && frenchExperience[entry.id]
    return translation ? { ...entry, ...translation } : entry
  }

  function technologyDescription(tech: Technology) {
    return (isFrench.value && frenchTechnologies[tech.id]) || tech.description
  }

  function technologyGroup(group: { id: string; label: string }) {
    return (isFrench.value && frenchTechnologyGroups[group.id]) || group.label
  }

  return {
    locale,
    t,
    cvUrl,
    localizeProject,
    localizeExperience,
    technologyDescription,
    technologyGroup,
  }
}
