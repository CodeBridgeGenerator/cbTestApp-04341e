const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("arrayObjects service", () => {
  let thisService;
  let arrayObjectCreated;
  let usersServiceResults;
  let users;

  beforeEach(async () => {
    thisService = await app.service("arrayObjects");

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
    assert.ok(thisService, "Registered the service (arrayObjects)");
  });

  describe("#create", () => {
    const options = {"objectDropdown":{"key":"new value"}};

    beforeEach(async () => {
      arrayObjectCreated = await thisService.create({...options, ...users});
    });

    it("should create a new arrayObject", () => {
      assert.strictEqual(arrayObjectCreated.objectDropdown, options.objectDropdown);
    });
  });

  describe("#get", () => {
    it("should retrieve a arrayObject by ID", async () => {
      const retrieved = await thisService.findById(arrayObjectCreated._id);
      assert.strictEqual(retrieved._id.toString(), arrayObjectCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"objectDropdown":{"key":"updated value"}};

    it("should update an existing arrayObject ", async () => {
      const arrayObjectUpdated = await thisService.findByIdAndUpdate(
        arrayObjectCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(arrayObjectUpdated.objectDropdown, options.objectDropdown);
    });
  });

  describe("#delete", () => {
    it("should delete a arrayObject", async () => {
      const arrayObjectDeleted = await thisService.remove(arrayObjectCreated._id);
      assert.strictEqual(arrayObjectDeleted._id.toString(), arrayObjectCreated._id.toString());
    });
  });
});