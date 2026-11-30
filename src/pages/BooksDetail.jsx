Step A: state. Books.jsx has three states: books starts as [], then loading and error. For one book, does the starting value need to be an array? What's a good "nothing yet" value for a single book? (You've seen null before.)

Step B: the fetch. Copy the structure of fetchBooks, but ask yourself:

Which part of the URL needs to change so it asks for one book? (Try http://localhost:3001/books/3 in your browser first, and look at what comes back.)
Where does the number come from? You already have it from useParams.

Step C: not found. Open http://localhost:3001/books/9999 in the browser. It returns {}, and the status is 404. Your res.ok check is already built for that case. What message do you want shown, and which state stores it?

Step D: the dependency array. The effect now uses id. Following the rule from earlier, what should be in the array?

Step E: the screen. Before you show the book's details, what must be true? Think about what's on screen on the first render, when the book is still null. If you try to show book.title while it's null, you'll get a red crash. So handle the loading and error states first with early returns, the same way Books.jsx does.

Here is a skeleton to help you start. The blanks are yours to fill in:

jsx
function BooksDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBook() {
      try {
        // fetch the URL that includes the id
        // check res.ok, throw if not ok
        // save the data in state
      } catch (err) {
        // save the message
      } finally {
        // loading is over
      }
    }
    fetchBook();
  }, [/* ? */]);

  // early returns: loading, error
  // then show title, author, genre, status and a "Back to books" link
}

Fill in the blanks and send it, even if it doesn't work. Tell me which step you got stuck on if you're stuck, and I'll point you to the exact line.