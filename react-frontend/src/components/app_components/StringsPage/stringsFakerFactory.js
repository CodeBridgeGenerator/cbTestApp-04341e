
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
text: faker.lorem.sentence(""),
textArea: faker.lorem.sentence(""),
editor: faker.lorem.sentence(""),
icon: faker.lorem.sentence(""),
image: faker.lorem.sentence(""),
avatar: faker.lorem.sentence(""),
chip: faker.lorem.sentence(""),
fileUpload: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
