const express = require('express');
const router = express.Router()

const {
    getAllUsers,getUserById,
    updateUserById,softDeleteUserById} = require('../controllers/userController');

router.get('/users',getAllUsers);
router.get('/user/:id',getUserById);
router.put('/update/:id',updateUserById);
router.put('/delete/:id',softDeleteUserById);

module.exports = router;