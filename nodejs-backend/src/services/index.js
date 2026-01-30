const strings = require("./strings/strings.service.js");
const numbers = require("./numbers/numbers.service.js");
const booleanDates = require("./booleanDates/booleanDates.service.js");
const arrayObjects = require("./arrayObjects/arrayObjects.service.js");
const objectidJsons = require("./objectidJsons/objectidJsons.service.js");
const fruits = require("./fruits/fruits.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(strings);
  app.configure(numbers);
  app.configure(booleanDates);
  app.configure(arrayObjects);
  app.configure(objectidJsons);
  app.configure(fruits);
    // ~cb-add-configure-service-name~
};
