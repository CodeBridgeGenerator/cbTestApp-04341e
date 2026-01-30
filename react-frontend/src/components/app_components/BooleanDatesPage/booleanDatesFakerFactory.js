
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
text: faker.lorem.sentence(""),
tick: faker.lorem.sentence(""),
checkBox: faker.lorem.sentence(""),
switch: faker.lorem.sentence(""),
dateText: faker.lorem.sentence(""),
calendar: faker.date.past(""),
dateTime12Hrs: faker.date.past(""),
range: faker.date.past(""),
multiple: faker.date.past(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
