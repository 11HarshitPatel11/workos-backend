const mongoose = require('mongoose');
const { act } = require('react');
const historySchema = new mongoose.Schema({

      action: String,

      by:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },

      comment: String,

      at:{
        type: Date,
        default: Date.now
      }
},{_id: false});

const workflowSchema = new mongoose.Schema({
    orgId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Organization',
        required: true
    },

    type:{
        type: String,
        enum: ["ONBOARDING", "OFFBOARDING", "OTHER"],
        required: true
    },

    title: String,
    description: String,

    Status:{
        type: String,
        required: true,
    },

    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignedTo:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },

    metadata:{
        type: Object,
        default: {}
    },

    history:[historySchema]


},{timestamps: true});

module.exports = mongoose.model("Workflow", workflowSchema);