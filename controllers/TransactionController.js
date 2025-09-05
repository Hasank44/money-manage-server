const Transaction = require('../models/Transaction');
const User = require('../models/User');
const transactionValidator = require('../validator/TransactionValidator');

exports.transactionGetController = async (req, res) => {
    const { _id } = req.user;
    try {
        const transactions = await Transaction.find({ author: _id});
        if (transactions.length > 0) {
            return res.status(200).json({
                message: 'Current Transactions',
                transactions
            });
        };
        return res.status(404).json({
            message: 'No transactions found'
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to retrieve transactions',
            error: error.message
        });
    };
};

exports.transactionPostController = async (req, res) => {
    const { amount, type, note } = req.body;
    const validate = transactionValidator({ amount, type, note });
    const userId = req.user._id
    if (!userId || !req.user._id) {
        return res.status(401).json({
            message: 'Unauthorized: User not authenticated'
        });
    }
    try {
        if (!validate.isValid) {
            return res.status(400).json(validate.error);
        };
        const transaction = new Transaction({
            amount,
            type,
            note,
            author: userId
        });
        const trans = await transaction.save();
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        };
        let updatedUser = { ...user._doc };
        if (type === 'income') {
            updatedUser.balance += amount;
            updatedUser.income += amount;
        } else if (type === 'expense') {
            updatedUser.balance -= amount;
            updatedUser.expense += amount;
        };
        updatedUser.transactions.unshift(trans._id);
        await User.findByIdAndUpdate(
            userId,
            { $set: updatedUser },
            { new: true }
        );
        return res.status(201).json({
            message: 'Transaction Successfully Created',
            transaction: trans
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to create transaction',
            error: error.message
        });
    };
};

exports.transactionGetOneController = async (req, res) => {
    const { transactionId } = req.params;
    try {
        const transaction = await Transaction.findById(transactionId);
        if (!transaction) {
            return res.status(404).json({
                message: 'Transaction not found'
            });
        };
        return res.status(200).json({
            message: 'Transaction retrieved successfully',
            transaction
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to retrieve transaction',
            error: error.message
        });
    };
};

exports.transactionUpdateController = async (req, res) => {
    const { transactionId } = req.params;
    const { amount, type, note } = req.body;
    const validate = transactionValidator({ amount, type, note });

    try {
        if (!validate.isValid) {
            return res.status(400).json(validate.error);
        };
        const transaction = await Transaction.findOne({ _id: transactionId});
        if (!transaction) {
            return res.status(404).json({
                message: 'Transaction not found'
            });
        };
        const updated = await Transaction.findOneAndUpdate(
            { _id: transactionId},
            { $set: { amount, type, note } },
            { new: true }
        );
        return res.status(200).json({
            message: 'Transaction updated successfully',
            transaction: updated
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to update transaction',
            error: error.message
        });
    };
};

exports.transactionDeleteController = async ( req, res ) =>{
    const { transactionId } = await req.params;
    try {
        const deleted = await Transaction.findOneAndDelete({ _id: transactionId});
        if(deleted){
            return res.status(202).json({
                message:'Transaction delete success'
            });
        }else{
            res.status(400).json({
                message:'Transaction not deleted'
            });;
        };
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to Delete transaction',
            error: error.message
        });
    };
};