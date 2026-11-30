import { Outlet, NavLink } from "react-router-dom";

function Layout() {
    const linkClass = ({ isActive }) =>
        isActive
          ? 'bg-amber-700 text-white font-semibold px-3 py-1.5 rounded-lg'
          : 'text-stone-600 hover:bg-stone-200/70 hover:text-stone-900 px-3 py-1.5 rounded-lg transition'
    return(
        <div className="min-h-screen bg-amber-100 text-stone-900 flex flex-col">
            <nav className="flex justify-evenly gap-6 p-4 border-b border-black bg-amber-300">
                <div>
                    <h2 className="text-mist-950 text-3xl font-black">BOOKSHELF</h2>
                </div>
                <div className="flex gap-6">                
                <NavLink to="/" 
                end className={linkClass}>Home</NavLink>
                <NavLink to="/books" className={linkClass}>Books</NavLink>
                </div>
            </nav>
            
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default Layout;