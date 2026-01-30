const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("strings service", () => {
  let thisService;
  let stringCreated;
  let usersServiceResults;
  let users;

  beforeEach(async () => {
    thisService = await app.service("strings");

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
    assert.ok(thisService, "Registered the service (strings)");
  });

  describe("#create", () => {
    const options = {"text":"new value","textArea":"new value","editor":"new value","icon":"new value","image":"new value","avatar":"new value","chip":"new value","fileUpload":"new value"};

    beforeEach(async () => {
      stringCreated = await thisService.create({...options, ...users});
    });

    it("should create a new string", () => {
      assert.strictEqual(stringCreated.text, options.text);
assert.strictEqual(stringCreated.textArea, options.textArea);
assert.strictEqual(stringCreated.editor, options.editor);
assert.strictEqual(stringCreated.icon, options.icon);
assert.strictEqual(stringCreated.image, options.image);
assert.strictEqual(stringCreated.avatar, options.avatar);
assert.strictEqual(stringCreated.chip, options.chip);
assert.strictEqual(stringCreated.fileUpload, options.fileUpload);
    });
  });

  describe("#get", () => {
    it("should retrieve a string by ID", async () => {
      const retrieved = await thisService.findById(stringCreated._id);
      assert.strictEqual(retrieved._id.toString(), stringCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"text":"updated value","textArea":"updated value","editor":"updated value","icon":"updated value","image":"updated value","avatar":"updated value","chip":"updated value","fileUpload":"updated value"};

    it("should update an existing string ", async () => {
      const stringUpdated = await thisService.findByIdAndUpdate(
        stringCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(stringUpdated.text, options.text);
assert.strictEqual(stringUpdated.textArea, options.textArea);
assert.strictEqual(stringUpdated.editor, options.editor);
assert.strictEqual(stringUpdated.icon, options.icon);
assert.strictEqual(stringUpdated.image, options.image);
assert.strictEqual(stringUpdated.avatar, options.avatar);
assert.strictEqual(stringUpdated.chip, options.chip);
assert.strictEqual(stringUpdated.fileUpload, options.fileUpload);
    });
  });

  describe("#delete", () => {
    it("should delete a string", async () => {
      const stringDeleted = await thisService.remove(stringCreated._id);
      assert.strictEqual(stringDeleted._id.toString(), stringCreated._id.toString());
    });
  });
});