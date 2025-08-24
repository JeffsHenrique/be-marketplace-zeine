import { ProductCategory } from "@/app/types/ProductCategory";
import { ProductStatus } from "@/app/types/ProductStatus";
import { fakerPT_PT as faker } from '@faker-js/faker';


export async function makeRandomProduct(userId: number) {
    const newProduct = {
        user_id: userId,
        title: faker.music.songName(),
        image: faker.image.url(),
        category: ProductCategory.CLOTHES,
        description: faker.lorem.sentence(),
        price_in_cents: faker.number.int({ min: 1000, max: 10000 }),
        status: ProductStatus.PUBLISHED,
    }

    return newProduct
}