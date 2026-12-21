export interface OtomePreview {
    readonly _id: string
    image: string | null
}

export interface Otome extends OtomePreview {
    title: string
    alternative_titles: { language: string; title: string }[]
    description?: string
    developers: string[],
    original_language: import('./const/languages').LanguageId
    votecount?: number
    rating?: number
    release_date?: number
}