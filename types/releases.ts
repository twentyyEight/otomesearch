interface Release {
    readonly _id: string
    title: string
    release_date?: number
    voiced: 1 | 3 | 4
    minage: number
    patch: boolean
    official: boolean
    platforms: import('./const/platforms').PlatformId[]
    extlinks: { site: import('./const/extlinks').ExtlinkName; value: string }[]
    language: import('./const/languages').LanguageId
    publisher?: string
}