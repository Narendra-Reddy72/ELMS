import { useEffect, useState } from "react";
import axios from 'axios'
function BookList() {
    const[books,setBooks] = useState([])
    
    const fetchbooks = async()=>{
         const response = await axios.get('http://127.0.0.1:3000/api/book/books')
         setBooks(response.data.data)
        }
        useEffect(()=>{
            fetchbooks()
        },[])

    return(
        <div>
          <ul>
             {books.map((book)=>(
                <li key={book.id}>
                   <li>{book.title}</li>
                   <li>{book.author}</li>
                   <li>{book.pages}</li>
                   <li>{book.image}</li>
                   <li>{book.isbn}</li>
                   <li>{book.publishedAt}</li>
                   <li>{book.genre}</li>
                </li>
             ))}
          </ul>
          <button></button>
        </div>
    )
}
export default BookList;