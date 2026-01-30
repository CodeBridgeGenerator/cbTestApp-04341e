
    module.exports = function (app) {
        const modelName = "fruits";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            fruitName: { type:  String , required: true, comment: "Fruit Name, p, false, false, false, false, false, false, false, , , , ," },
colour: { type:  String , trim: true, comment: "Colour, p, false, false, false, false, false, false, false, , , , ," },
taste: { type:  String , lowercase: true, uppercase: true, comment: "Taste, p, false, false, false, false, false, false, false, , , , ," },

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