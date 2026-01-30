
    module.exports = function (app) {
        const modelName = "numbers";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            text: { type: Number, comment: "Text, p_number, false, false, false, false, false, false, false, , , , ," },
badge: { type: Number, comment: "Badge, badge, false, false, false, false, false, false, false, , , , ," },
knob: { type: Number, comment: "Knob, knob, false, false, false, false, false, false, false, , , , ," },
rating: { type: Number, comment: "Rating, rating, false, false, false, false, false, false, false, , , , ," },
slider: { type: Number, comment: "Slider, slider, false, false, false, false, false, false, false, , , , ," },
progressBar: { type: Number, comment: "Progress Bar, progressBar, false, false, false, false, false, false, false, , , , ," },
currency: { type: Number, comment: "Currency, currency, false, false, false, false, false, false, false, , , , ," },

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