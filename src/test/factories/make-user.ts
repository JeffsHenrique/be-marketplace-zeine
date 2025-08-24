import { fakerPT_BR as faker } from '@faker-js/faker'

export async function makeRandomUser() {
    const password_hash = faker.internet.password()

    const newUser = {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password_hash,
        telephone_number: faker.phone.number(),
    }

    return newUser
}