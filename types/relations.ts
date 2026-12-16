type RelationType = 'alt' | 'char' | 'fan' | 'orig' | 'par' | 'preq' | 'seq' | 'ser' | 'set' | 'side'

interface Relation {
    readonly _id: string
    otome_id: string
    relations: {
        otome_id: string
        relation: RelationType
        official: boolean        
    }[]
}

interface OtomeRelation {
    readonly _id: string
    relation: RelationType
    official: boolean
    image: string
}