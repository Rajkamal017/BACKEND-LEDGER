const mongoose = require("mongoose")


const transactionSchema = new mongoose.Schema({

    fromAccount : {
        type : mongoose.Schema.Types.ObjectId,
        ref: "account",
        required : [true, "Transactions must be associated with the from account"],
        index : false
    },
    toAccount : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "account",
        required : [true, "Transaction must be associated with the to account."],
        index : true
    },

    status : {
        type : String,
        enum : {
            values:["PENDING","COMPLETED", "FAILED", "REVERSED"],
            message: "Status can be either PENDING, COMPLETED,FAILED or REVERSED"
        },
        default: "Pending",
    },
    amount: {
        type: Number,
        required : [true, "Amount is required to creating a transactions"],
        min : [0, "Transaction amount can't be negative"]
    },
    idempotencyKey :{
        type : String,
        required : [true, "idempotency key is required for creating a transactions."],
        index : true,
        unique : true
    }
},{
    timestamps: true
})

const transactionModel = mongoose.model("transactions", transactionSchema)

module.exports = transactionModel

