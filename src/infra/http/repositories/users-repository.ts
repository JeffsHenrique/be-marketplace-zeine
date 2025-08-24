import type { User, UserInsert } from "./drizzle/drizzle-types";

export interface UsersRepository {
    createUser(data: UserInsert): Promise<User>
    findUserByEmail(email: string): Promise<User | null>
    findUserById(id: number): Promise<User | null>
    // updateUser({ ... }): Promise<User>
    // deleteUser({ ... }): Promise<User>
}