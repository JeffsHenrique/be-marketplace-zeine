import { db } from "@/infra/db";
import { users } from "@/infra/db/schema/users";
import { eq } from "drizzle-orm";
import { v7 as uuidv7 } from 'uuid';
import type { UsersRepository } from "../users-repository";
import type { User, UserInsert } from "./drizzle-types";

export class DrizzleUsersRepository implements UsersRepository {
    async createUser(data: UserInsert): Promise<User> {
        const publicId = uuidv7()

        const userData = { ...data, public_id: publicId }
        const [user] = await db
            .insert(users)
            .values(userData)
            .returning()

        return user
    }

    async findUserByEmail(email: string): Promise<User | null> {
        const [user] = await db
            .select()
            .from(users)
            .where(eq(users.email, email))

        return user
    }

    async findUserById(id: number): Promise<User | null> {
        const [user] = await db
            .select()
            .from(users)
            .where(eq(users.id, id))

        return user
    }
}