
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
text: faker.datatype.number(""),
badge: faker.datatype.number(""),
knob: faker.datatype.number(""),
rating: faker.datatype.number(""),
slider: faker.datatype.number(""),
progressBar: faker.datatype.number(""),
currency: faker.datatype.number(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
