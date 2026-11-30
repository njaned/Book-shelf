import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className='py-3.5'>
        <div className='text-center '>
      <h1 className='font-black text-3xl'>404 - Page Not Found</h1>
      <p className='font-extrabold text-2xl'>
        The route you are looking for does not exist.
      </p>
      <Link
        to="/"
        className='inline-block bg-amber-400 text-zinc-950 font-semibold px-5 py-2 rounded hover:bg-amber-300 '
      >
        Back to Home
      </Link>
      </div>

    </div>
  );
}

export default NotFound;