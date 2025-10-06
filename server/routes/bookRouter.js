const express = require('express');
const router = express.Router()

const {
    CreateBook,getAllBooks,
    getBookById,
    updateBookById,
    SoftDeleteBookById} = require('../controllers/bookController');

router.post('/create',CreateBook)

router.get('/books',getAllBooks)

router.get('/book',getBookById)

router.put('/update/book/:id',updateBookById)

router.delete('/delete/book/:id',SoftDeleteBookById)

module.exports = router;