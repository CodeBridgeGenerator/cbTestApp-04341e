
    module.exports = function (app) {
        const modelName = "objectid_jsons";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            fruitColour: { type: Schema.Types.ObjectId, ref: "fruits", comment: "Fruit Colour, dropdown, false, true, true, true, true, true, false, fruits, fruits, one-to-one, colour," },
fruitTaste: { type: Schema.Types.ObjectId, ref: "fruits", comment: "Fruit Taste, dropdown, false, true, true, true, false, true, true, fruits, fruits, one-to-one, taste," },
json: { type: Schema.Types.Mixed , comment: "JSON, pre, false, true, true, false, false, false, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true }
          },
          {
            timestamps: true
        });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };