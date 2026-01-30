
    module.exports = function (app) {
        const modelName = "strings";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            text: { type:  String , required: true, comment: "Text, p, false, false, false, false, false, false, false, , , , ," },
textArea: { type:  String , unique: true, comment: "Text Area, inputTextarea, false, false, false, false, false, false, false, , , , ," },
editor: { type:  String , index: true, comment: "Editor, editor, false, false, false, false, false, false, false, , , , ," },
icon: { type:  String , trim: true, comment: "Icon, icon, false, false, false, false, false, false, false, , , , ," },
image: { type:  String , unique: true, comment: "Image, image, false, false, false, false, false, false, false, , , , ," },
avatar: { type:  String , required: true, unique: true, comment: "Avatar, avatar, false, false, false, false, false, false, false, , , , ," },
chip: { type: [String] , comment: "Chip, chip, false, false, false, false, false, false, false, , , , ," },
fileUpload: { type:  [Schema.Types.ObjectId], ref: "document_storages" , comment: "File Upload, file_upload, false, false, false, false, false, false, false, , , , ," },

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