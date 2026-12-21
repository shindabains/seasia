import type { Project } from '@/types'

/** Filter by main category id, optional subcategory id, and optional search query */
export function filterProjects(
  allProjects: Project[],
  mainCategoryId: 'all' | string,
  searchQuery: string,
  subcategoryId?: 'all' | string
): Project[] {
  const normalizedQuery = searchQuery.trim().toLowerCase()

  return allProjects.filter((project) => {
    if (mainCategoryId !== 'all') {
      const mainIds = project.main_category_ids ?? []
      if (!mainIds.includes(mainCategoryId)) return false
    }
    if (subcategoryId && subcategoryId !== 'all') {
      const subIds = project.subcategory_ids ?? []
      if (!subIds.includes(subcategoryId)) return false
    }

    if (!normalizedQuery) return true

    const haystack = [
      project.title,
      project.description,
      project.industry,
      project.client,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return haystack.includes(normalizedQuery)
  })
}

