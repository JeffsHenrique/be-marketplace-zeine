import { v7 as uuidv7 } from 'uuid';
import type { User, UserInsert } from "../drizzle/drizzle-types";
import type { UsersRepository } from "../users-repository";

export class InMemoryUsersRepository implements UsersRepository {
    public user: User[] = []
    private idCounter = 1

    async createUser(data: UserInsert): Promise<User> {
        const userPublicId = uuidv7()

        const user = {
            id: this.idCounter++,
            public_id: userPublicId,
            name: data.name,
            email: data.email,
            telephone_number: data.telephone_number ?? "",
            password_hash: data.password_hash,
            created_at: new Date(),
            updated_at: new Date(),
            active: true
        }

        this.user.push(user)

        return user
    }

    async findUserByEmail(email: string): Promise<User | null> {
        const user = this.user.find(user => user.email === email)

        if (!user) {
            return null
        }

        return user
    }

    async findUserById(id: number): Promise<User | null> {
        const user = this.user.find(user => user.id === id)

        if (!user) {
            return null
        }

        return user
    }
}