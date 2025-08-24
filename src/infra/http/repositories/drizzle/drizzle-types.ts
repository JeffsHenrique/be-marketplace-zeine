
export type User = {
    id: number,
    public_id: string,
    name: string,
    email: string,
    telephone_number: string | null,
    password_hash: string,
    created_at: Date,
    updated_at: Date,
    active: boolean
}

export type UserInsert = {
    name: string,
    email: string,
    password_hash: string,
    telephone_number?: string,
    id?: number,
    public_id?: string,
    created_at?: Date,
    updated_at?: Date,
    active?: boolean
}

export type Product = {
    id: number,
    public_id: string,
    user_id: number,
    image: string,
    category: string,
    title: string,
    description: string,
    price_in_cents: number,
    status: string,
    created_at: Date,
    published_at: Date | null,
    updated_at: Date
}

export type ProductInsert = {
    user_id: number,
    image: string,
    category: string,
    title: string,
    description: string,
    price_in_cents: number,
    status: string
}