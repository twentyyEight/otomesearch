type Roles = 'main' | 'primary'

interface CharacterPreview {
    readonly _id: string
    image?: string
    role: Roles
}

interface OtomeCharacter extends CharacterPreview {
    name: string
    sex?: 'f' | 'm' | 'b' | 'n'
    gender?: 'm' | 'f' | 'o' | 'a'
    seiyuu: { name: string; notes?: string }[]
    description?: string
    traits?: string[]
}

interface Character extends Omit<OtomeCharacter, 'role'> {
    otomes: { 
        id: string
        role: Roles 
        releases?: { id: string | null; role: Roles }[] 
    }[]
}