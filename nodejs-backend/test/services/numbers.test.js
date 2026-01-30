const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("numbers service", () => {
  let thisService;
  let numberCreated;
  let usersServiceResults;
  let users;

  beforeEach(async () => {
    thisService = await app.service("numbers");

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
    assert.ok(thisService, "Registered the service (numbers)");
  });

  describe("#create", () => {
    const options = {"text":23,"badge":23,"knob":23,"rating":23,"slider":23,"progressBar":23,"currency":23};

    beforeEach(async () => {
      numberCreated = await thisService.create({...options, ...users});
    });

    it("should create a new number", () => {
      assert.strictEqual(numberCreated.text, options.text);
assert.strictEqual(numberCreated.badge, options.badge);
assert.strictEqual(numberCreated.knob, options.knob);
assert.strictEqual(numberCreated.rating, options.rating);
assert.strictEqual(numberCreated.slider, options.slider);
assert.strictEqual(numberCreated.progressBar, options.progressBar);
assert.strictEqual(numberCreated.currency, options.currency);
    });
  });

  describe("#get", () => {
    it("should retrieve a number by ID", async () => {
      const retrieved = await thisService.findById(numberCreated._id);
      assert.strictEqual(retrieved._id.toString(), numberCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"text":100,"badge":100,"knob":100,"rating":100,"slider":100,"progressBar":100,"currency":100};

    it("should update an existing number ", async () => {
      const numberUpdated = await thisService.findByIdAndUpdate(
        numberCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(numberUpdated.text, options.text);
assert.strictEqual(numberUpdated.badge, options.badge);
assert.strictEqual(numberUpdated.knob, options.knob);
assert.strictEqual(numberUpdated.rating, options.rating);
assert.strictEqual(numberUpdated.slider, options.slider);
assert.strictEqual(numberUpdated.progressBar, options.progressBar);
assert.strictEqual(numberUpdated.currency, options.currency);
    });
  });

  describe("#delete", () => {
    it("should delete a number", async () => {
      const numberDeleted = await thisService.remove(numberCreated._id);
      assert.strictEqual(numberDeleted._id.toString(), numberCreated._id.toString());
    });
  });
});