export type TagId = `g${number}`

export interface Tag {
    readonly _id: string
    readonly id: TagId
    name: string
    description?: string
}