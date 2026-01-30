const mongoose = require('mongoose');

const auditlogSchema = new mongoose.Schema({
    orgId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Organization',
        required: true

    },
    actorId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    action :{
         type: String,
         required: true

    },

    entityType:{
        type: String,
        required: true
    },

    entityId:{
        type: mongoose.Schema.Types.ObjectId,
        required: true
    }


},{timestamps: true});
module.exports = mongoose.model("AuditLog", auditlogSchema);