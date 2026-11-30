import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext.jsx';
import Shield from '../../../assets/shield.png';
import User from '../../../assets/user.png';

const Navbar = () => {
    const { logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className='bg-ocean-200 w-full sticky top-0 z-50 shadow-sm'>
            <div className='h-16 sm:h-20 w-full flex justify-between items-center px-4 sm:px-5 py-2'>
                <Link to="/client/home" className='flex gap-2 items-center shrink-0' onClick={() => setMenuOpen(false)}>
                    <img src={Shield} alt="Civic Alert" className='h-9 sm:h-11' />
                    <p className='text-2xl sm:text-3xl text-white font-semibold font-syne whitespace-nowrap'>Civic Alert</p>
                </Link>

                {/* Desktop navigation */}
                <div className='hidden md:flex gap-7 items-center'>
                    <Link to="/client/reports" className='text-xl text-white font-semibold font-syne hover:opacity-85 transition-opacity'>
                        Rapoarte
                    </Link>
                    <Link to="/client/faq" className='text-xl text-white font-semibold font-syne hover:opacity-85 transition-opacity'>
                        FAQ
                    </Link>
                    <Link to="/client/contact" className='text-xl text-white font-semibold font-syne hover:opacity-85 transition-opacity'>
                        Contact
                    </Link>
                    <Link to="/client/profile" aria-label="Profil" className='hover:opacity-85 transition-opacity'>
                        <img src={User} alt="Profil" className='h-8 w-8' />
                    </Link>
                </div>

                {/* Mobile controls */}
                <div className='flex items-center gap-3 md:hidden'>
                    <Link to="/client/profile" aria-label="Profil" onClick={() => setMenuOpen(false)}>
                        <img src={User} alt="Profil" className='h-7 w-7' />
                    </Link>
                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label={menuOpen ? "Inchide meniul" : "Deschide meniul"}
                        aria-expanded={menuOpen}
                        className='text-white p-2 rounded-lg hover:bg-ocean-300 focus:outline-none focus:ring-2 focus:ring-white/60'
                    >
                        {menuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile dropdown menu */}
            {menuOpen && (
                <div className='md:hidden bg-ocean-300 px-4 py-3 flex flex-col gap-2 border-t border-white/15'>
                    <Link
                        to="/client/reports"
                        onClick={() => setMenuOpen(false)}
                        className='text-lg text-white font-semibold font-syne py-2 px-2 rounded-lg hover:bg-ocean-400'
                    >
                        Rapoarte
                    </Link>
                    <Link
                        to="/client/faq"
                        onClick={() => setMenuOpen(false)}
                        className='text-lg text-white font-semibold font-syne py-2 px-2 rounded-lg hover:bg-ocean-400'
                    >
                        FAQ
                    </Link>
                    <Link
                        to="/client/contact"
                        onClick={() => setMenuOpen(false)}
                        className='text-lg text-white font-semibold font-syne py-2 px-2 rounded-lg hover:bg-ocean-400'
                    >
                        Contact
                    </Link>
                    <Link
                        to="/client/profile"
                        onClick={() => setMenuOpen(false)}
                        className='text-lg text-white font-semibold font-syne py-2 px-2 rounded-lg hover:bg-ocean-400'
                    >
                        Profil
                    </Link>
                </div>
            )}
        </nav>
    );
}

export default Navbar;