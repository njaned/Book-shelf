import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'

function Books() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchBooks() {
            try {            
            const res = await fetch("http://localhost:3001/books")
            if(!res.ok) {
                throw new Error(`Failed to fetch books (Status: ${res.status})`);
            }

            const data = await res.json();
            setBooks(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }

        } 

     fetchBooks();

    }, []);

    if(loading) {
        return <p className="font-black">loading...</p>
    }

    if(error) {
        return <p>{error}</p>
    }


 
    return(
        <div className='py-3.5'>
            <ul className='flex flex-row flex-wrap justify-evenly  gap-3'>
                {books.map((book) => (
                    <li key={book.id} className='border-2 border-stone-900 rounded-2xl p-3 flex flex-col'>
                        <Link to={`/books/${book.id}`} className='flex flex-col'>
                    <span className='font-bold'><span className='font-black'>Title:</span> {book.title}</span>
                    <span className='font-bold'><span className='font-black'>Author:</span> {book.author}</span>
                    <span className='font-bold'><span className='font-black'>Genre:</span> {book.genre}</span>
                    <span className='font-bold'><span className='font-black'>Status: </span>{book.read ? "Read" : "Not Read"}</span>
                    </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Books;