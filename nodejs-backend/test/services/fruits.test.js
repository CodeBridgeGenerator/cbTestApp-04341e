const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("fruits service", () => {
  let thisService;
  let fruitCreated;
  let usersServiceResults;
  let users;

  beforeEach(async () => {
    thisService = await app.service("fruits");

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
    assert.ok(thisService, "Registered the service (fruits)");
  });

  describe("#create", () => {
    const options = {"fruitName":"new value","colour":"new value","taste":"new value"};

    beforeEach(async () => {
      fruitCreated = await thisService.create({...options, ...users});
    });

    it("should create a new fruit", () => {
      assert.strictEqual(fruitCreated.fruitName, options.fruitName);
assert.strictEqual(fruitCreated.colour, options.colour);
assert.strictEqual(fruitCreated.taste, options.taste);
    });
  });

  describe("#get", () => {
    it("should retrieve a fruit by ID", async () => {
      const retrieved = await thisService.findById(fruitCreated._id);
      assert.strictEqual(retrieved._id.toString(), fruitCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fruitName":"updated value","colour":"updated value","taste":"updated value"};

    it("should update an existing fruit ", async () => {
      const fruitUpdated = await thisService.findByIdAndUpdate(
        fruitCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(fruitUpdated.fruitName, options.fruitName);
assert.strictEqual(fruitUpdated.colour, options.colour);
assert.strictEqual(fruitUpdated.taste, options.taste);
    });
  });

  describe("#delete", () => {
    it("should delete a fruit", async () => {
      const fruitDeleted = await thisService.remove(fruitCreated._id);
      assert.strictEqual(fruitDeleted._id.toString(), fruitCreated._id.toString());
    });
  });
});