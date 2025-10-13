import axios from "axios"
import { useState } from "react"

function BookForm (){
    const[title,setTitle] = useState("")
    const[author,setAuthor] = useState("")
    const[pages,setPages] = useState("")
    const[image,setImage] = useState("")
    const[publishedAt,setPublishedAt] = useState("")
    const[isbn,setIsbn] = useState("")
    const[genre,setGenre] = useState("fiction")

    const handleSubmit = async(e)=>{
        e.preventDefault()
        try{
            const payload = {title,author,pages,image,publishedAt,isbn,genre}
            const response = await axios.post('http://127.0.0.1:3000/api/book/create',payload);
            console.log(response.data.data)
        }catch(err){
            console.log(err)
        }
    }
    return(
        <div>
            <form action="" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title">Title</label>
                    <input type="text" id="title" name="title" value={title} onChange={(e)=>{setTitle(e.target.value)}}/>
                </div>
                <div>
                    <label htmlFor="description">author</label>
                    <input type="text" id="description" name="description"  value={author} onChange={(e)=>{setAuthor(e.target.value)}}/>
                </div>
                <div>
                    <label htmlFor="pages" >Pages</label>
                    <input type="Number" id="pages" name="pages"  value={pages} onChange={(e)=>{setPages(e.target.value)}}/>
                </div>
                <div>
                    <label htmlFor="image">Image</label>
                    <input type="text"  id="image" name="image"  value={image} onChange={(e)=>{setImage(e.target.value)}} />
                </div>
                <div>
                    <label htmlFor="publishedAt">PublishedAt</label>
                    <input type="date" id="publishedAt" name="publishedAt" value={publishedAt} onChange={(e)=>setPublishedAt(e.target.value)}/>
                </div>
                <div>
                    <label htmlFor="isbn">Isbn</label>
                    <input type="Number" id="isbn" name="isbn"  value={isbn} onChange={(e)=>{setIsbn(e.target.value)}}/>
                </div>
                <div>
                    <label htmlFor="genre">Genre</label>
                    <select name="genre" id="genre"  value={genre} onChange={(e)=>{setGenre(e.target.value)}}>
                        <option value="progrmaning">programing</option>
                        <option value="science">science</option>
                        <option value="maths">maths</option>
                        <option value="fiction">fiction</option>
                        <option value="horror">horror</option>
                        <option value="mythology">mythology</option>
                    </select>
                </div>
                <button type="submit">Add</button>
            </form>

        </div>
    )
}
export default BookForm