const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("objectidJsons service", () => {
  let thisService;
  let objectidJsonCreated;
  let usersServiceResults;
  let users;

  beforeEach(async () => {
    thisService = await app.service("objectidJsons");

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
    assert.ok(thisService, "Registered the service (objectidJsons)");
  });

  describe("#create", () => {
    const options = {"fruitColour":"aasdfasdfasdfadsfadfa","fruitTaste":"aasdfasdfasdfadsfadfa","json":{"name":"John Doe Many","age":20,"dateofbirth":"1999-01-01T00:00:00.000Z"}};

    beforeEach(async () => {
      objectidJsonCreated = await thisService.create({...options, ...users});
    });

    it("should create a new objectidJson", () => {
      assert.strictEqual(objectidJsonCreated.fruitColour, options.fruitColour);
assert.strictEqual(objectidJsonCreated.fruitTaste, options.fruitTaste);
assert.strictEqual(objectidJsonCreated.json, options.json);
    });
  });

  describe("#get", () => {
    it("should retrieve a objectidJson by ID", async () => {
      const retrieved = await thisService.findById(objectidJsonCreated._id);
      assert.strictEqual(retrieved._id.toString(), objectidJsonCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fruitColour":"345345345345345345345","fruitTaste":"345345345345345345345","json":{"name":"John Doe","age":200,"dateofbirth":"2025-01-31T00:00:00.000Z"}};

    it("should update an existing objectidJson ", async () => {
      const objectidJsonUpdated = await thisService.findByIdAndUpdate(
        objectidJsonCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(objectidJsonUpdated.fruitColour, options.fruitColour);
assert.strictEqual(objectidJsonUpdated.fruitTaste, options.fruitTaste);
assert.strictEqual(objectidJsonUpdated.json, options.json);
    });
  });

  describe("#delete", () => {
    it("should delete a objectidJson", async () => {
      const objectidJsonDeleted = await thisService.remove(objectidJsonCreated._id);
      assert.strictEqual(objectidJsonDeleted._id.toString(), objectidJsonCreated._id.toString());
    });
  });
});