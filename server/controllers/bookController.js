const Book = require('../models/bookModel');

exports.CreateBook = async(req,res)=>{
    const{title,author,image,pages,isbn,publishedAt,genre,addedBy} = req.body;
    try{
        const newBook =  new Book({
            title,
            author,
            image,
            pages,
            isbn,
            publishedAt,
            genre,
            addedBy
        })
        await newBook.save()
        return res.status(201).json({success:true,data:newBook})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}
exports.getAllBooks = async(req,res)=>{
    const books = await Book.getActiveBooksWithUsers();
    try{
        if(!books){
            return res.status(404).json({success:false,message:"Books not found"})
        }
        return res.status(200).json({success:true,data:books})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}

exports.getBookById = async(req,res)=>{
    const{id} = req.params;
    try{
        const book = await Book.findById(id).populate('issuedBy')
        if(!book || book.isDeleted){
            return res.status(404).json({success:false,message:"Book not found"})
        }
        return res.status(200).json({success:true,data:book})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}

exports.updateBookById = async(req,res)=>{
    const{id} = req.params;
    const{title,author,image,pages,isbn,publishedAt,genre} = req.body;
    try{
        const book = await Book.findByIdAndUpdate(
            id,
            { title,author,image,pages,isbn,publishedAt,genre},
            {runValidators:true,new:true})
        if(!book|| book.isDeleted){
            return res.status(404).json({success:false,message:"Book not found"})
        }
        return res.status(200).json({success:true,data:book})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}

exports.SoftDeleteBookById = async(req,res)=>{
    const{id} = req.params;
    try{
        const book = await Book.findById(id)
        if(!book){
            return res.status(404).json({success:false,message:"Book not deleted"})
        }
        const deletedBook = await book.softDelete()
        return res.status(200).json({success:true,data:deletedBook})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}

exports.issueBookById = async(req,res)=>{
    const {id} = req.params
    const {userId} = req.body
    try{
        const book = await Book.findById(id).populate('issuedBy')
        if(!book||book.isDeleted){
            return res.status(404).json({success:false,message:"Book not found"})
        }
        const issuedBook = await book.issueBook(userId)
        return res.status(200).json({success:true,data:issuedBook})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}

exports.restoreBookById = async(req,res)=>{
    const{id} = req.params;
    try{
        const book = await Book.findById(id)
        if(!book){
            return res.status(404).json({success:false,message:"Book not restored"})
        }
        const restoredBook = await book.restore()
        return res.status(200).json({success:true,data:restoredBook})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}

exports.returnBookById = async(req,res)=>{
    const {id} = req.params
    try{
        const book = await Book.findById(id).populate('issuedBy')
        if(!book || book.isDeleted){
            return res.status(404).json({success:false,message:"Book not found"})
        }
        const returnedBook = await book.returnBook()
        return res.status(200).json({success:true,data:returnedBook})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}
exports.searchBook= async(req,res)=>{
    const {author,genre} = req.query;
    try{
        const books = await Book.find({
            author:author,
            genre:{
                $in:genre.split(',')
            },
            isDeleted:false
        }).sort('-publishedAt')

        const stats = await Book.aggregate([
            {$match:{isDeleted:false}},
            {$unwind:'$genre'},
            {$group:{_id:'$genre',count:{$sum:1}}},
            {$sort:{count:-1}}
        ])
        if(books.length==0){
            return res.status(404).json({success:false,message:"Books not found"})
        }
        return res.status(200).json({success:true,data:books,stats:stats})
    }catch(err){
        return res.status(500).json({success:false,message:err.message})
    }
}
