
    module.exports = function (app) {
        const modelName = "array_objects";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            , comment: "Array Dropdown, dropdownArray, false, true, true, true, false, false, true, , , , ," },
objectDropdown: { type: Schema.Types.Mixed, required: true, comment: "Object Dropdown, dropdownObject, false, true, true, true, true, true, false, , , , ," },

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