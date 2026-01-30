
import { faker } from "@faker-js/faker";
export default (user,count,fruitColourIds,fruitTasteIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
fruitColour: fruitColourIds[i % fruitColourIds.length],
fruitTaste: fruitTasteIds[i % fruitTasteIds.length],
json: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
