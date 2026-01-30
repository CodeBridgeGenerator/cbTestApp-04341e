const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("booleanDates service", () => {
  let thisService;
  let booleanDateCreated;
  let usersServiceResults;
  let users;

  beforeEach(async () => {
    thisService = await app.service("booleanDates");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (booleanDates)");
  });

  describe("#create", () => {
    const options = {"text":true,"tick":true,"checkBox":true,"switch":true,"dateText":1769753021432,"calendar":1769753021432,"dateTime12Hrs":1769753021432,"range":1769753021432,"multiple":1769753021432};

    beforeEach(async () => {
      booleanDateCreated = await thisService.create({...options, ...users});
    });

    it("should create a new booleanDate", () => {
      assert.strictEqual(booleanDateCreated.text, options.text);
assert.strictEqual(booleanDateCreated.tick, options.tick);
assert.strictEqual(booleanDateCreated.checkBox, options.checkBox);
assert.strictEqual(booleanDateCreated.switch, options.switch);
assert.strictEqual(booleanDateCreated.dateText, options.dateText);
assert.strictEqual(booleanDateCreated.calendar, options.calendar);
assert.strictEqual(booleanDateCreated.dateTime12Hrs, options.dateTime12Hrs);
assert.strictEqual(booleanDateCreated.range, options.range);
assert.strictEqual(booleanDateCreated.multiple, options.multiple);
    });
  });

  describe("#get", () => {
    it("should retrieve a booleanDate by ID", async () => {
      const retrieved = await thisService.findById(booleanDateCreated._id);
      assert.strictEqual(retrieved._id.toString(), booleanDateCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"text":false,"tick":false,"checkBox":false,"switch":false,"dateText":null,"calendar":null,"dateTime12Hrs":null,"range":null,"multiple":null};

    it("should update an existing booleanDate ", async () => {
      const booleanDateUpdated = await thisService.findByIdAndUpdate(
        booleanDateCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(booleanDateUpdated.text, options.text);
assert.strictEqual(booleanDateUpdated.tick, options.tick);
assert.strictEqual(booleanDateUpdated.checkBox, options.checkBox);
assert.strictEqual(booleanDateUpdated.switch, options.switch);
assert.strictEqual(booleanDateUpdated.dateText, options.dateText);
assert.strictEqual(booleanDateUpdated.calendar, options.calendar);
assert.strictEqual(booleanDateUpdated.dateTime12Hrs, options.dateTime12Hrs);
assert.strictEqual(booleanDateUpdated.range, options.range);
assert.strictEqual(booleanDateUpdated.multiple, options.multiple);
    });
  });

  describe("#delete", () => {
    it("should delete a booleanDate", async () => {
      const booleanDateDeleted = await thisService.remove(booleanDateCreated._id);
      assert.strictEqual(booleanDateDeleted._id.toString(), booleanDateCreated._id.toString());
    });
  });
});