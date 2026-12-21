/** @deprecated Use main category id or 'all' for portfolio filtering */
export type FilterCategory = 'all' | 'web' | 'mobile' | 'branding'

/** Public portfolio filter: 'all' or a main category id */
export type PortfolioFilterValue = 'all' | string

export type GalleryRowType =
  | 'full'
  | 'two-column'
  | 'three-column'
  | 'left-large'
  | 'right-large'

export interface GalleryRow {
  type: GalleryRowType
  images: string[]
}

export interface ProjectScopeOrResult {
  description: string
  chips: string[]
}

export interface RelatedPortfolioItem {
  id?: number
  slug?: string
  title: string
  description: string
  image: string
}

export interface Project {
  id: number
  slug: string
  title: string
  description: string
  /** @deprecated Use main_category_ids / subcategory_ids */
  category?: string
  main_category_ids?: string[]
  subcategory_ids?: string[]
  industry?: string
  image: string
  laptopImage?: string
  screenshots?: string[]
  client?: string
  projectDuration?: string
  overview?: string
  gallery?: GalleryRow[]
  scope?: ProjectScopeOrResult
  result?: ProjectScopeOrResult
  relatedImages?: string[]
  relatedPortfolios?: RelatedPortfolioItem[]
}

