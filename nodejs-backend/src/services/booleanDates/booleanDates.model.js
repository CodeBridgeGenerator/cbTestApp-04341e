
    module.exports = function (app) {
        const modelName = "boolean_dates";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            text: { type: Boolean, required: false, comment: "Text, p_boolean, false, true, true, true, true, true, true, , , , ," },
tick: { type: Boolean, required: false, comment: "Tick, tick, false, true, true, true, true, true, true, , , , ," },
checkBox: { type: Boolean, required: false, comment: "Check Box, checkbox, false, true, true, true, true, true, true, , , , ," },
switch: { type: Boolean, required: false, comment: "Switch, switch, false, true, true, true, true, true, true, , , , ," },
dateText: { type: Date, comment: "Date Text, calendar_12, false, true, true, true, false, false, true, , , , ," },
calendar: { type: Date, comment: "Calendar, p_calendar, false, true, true, true, true, true, true, , , , ," },
dateTime12Hrs: { type: Date, comment: "Date Time 12 Hrs, calendar_12, false, true, true, true, true, true, true, , , , ," },
range: { type: [Date], comment: "Range, calendar_range, false, true, true, true, true, true, true, , , , ," },
multiple: { type: [Date], comment: "Multiple, calendar_multiple, false, true, true, true, true, false, true, , , , ," },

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