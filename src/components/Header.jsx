import { useState, useEffect } from "react";
import logo from "../assets/logo.webp";
import { NavLink , useNavigate} from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { Link } from "react-router-dom";

function Header(){
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        await signOut(auth);
        closeMenu();
        navigate("/login", { replace: true });
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const isTeacher = user?.email?.toLowerCase().endsWith("teacher@gmail.com") ?? false;
    const portalPath = isTeacher ? "/teacher" : "/student";
    const portalLabel = isTeacher ? "Dashboard" : "Notes";

    return (
        <header className="flex items-center gap-2 justify-between py-5 px-5 z-30 fixed w-full bg-white shadow md:px-12 md:py-6 ">
            <div className="flex items-center gap-4">
                <Link to="/" aria-label="Return to home">
                    <img className="w-12.5 h-12.5" src={logo} alt="Logo" />
                </Link>
                <div>
                    <h1 className="sansation-bold primary-color text-xl leading-5.5">BAIT AN NOOR</h1>
                    <p className="text-sm secondary-color">ACADEMY</p>
                </div>
            </div>

            <nav className="hidden lg:flex gap-6 sansation-regular primary-color text-lg items-center">
                <NavLink to="/" end className="hover:text-[#39338b] ease-in">
                    Home
                </NavLink>

                <NavLink to="about" className="hover:text-[#39338b] ease-in"> {/* if /about then its absolete path */}
                    About Us
                </NavLink>

                {user && (
                    <NavLink to={portalPath} className="hover:text-[#39338b] ease-in">
                        {portalLabel}
                    </NavLink>
                )}

                {user ? (
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="button py-1 px-4 text-white rounded-[5px] hover:bg-[#BF8B28] ease-in cursor-pointer"
                    >
                        Log out
                    </button>
                ) : (
                    <NavLink
                        to="/login"
                        className="button py-1 px-4 text-white rounded-[5px] hover:bg-[#BF8B28] ease-in"
                    >
                        Log in
                    </NavLink>
                )}

            </nav>

            {/* hamburger menu */}
            <div className="lg:hidden">
                <button onClick={toggleMenu} className="text-2xl primary-color focus:outline-none">
                    <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                </button>
            </div>

            {/* Mobile menu */}
            {isMenuOpen && (
                <nav className="absolute top-full left-0 right-0 bg-white shadow-lg lg:hidden flex flex-col gap-4 p-5 sansation-regular primary-color text-lg">
                    <NavLink 
                        to="/" 
                        end 
                        className={({ isActive }) => isActive ? "bg-[#BF8B28] text-white -m-2 px-4 py-1 rounded ease-in" : "hover:text-[#39338b] ease-in px-2"}
                        onClick={closeMenu}
                    >
                        Home
                    </NavLink>

                    <NavLink 
                        to="about" 
                        className={({ isActive }) => isActive ? "bg-[#BF8B28] text-white -m-2 px-4 py-1 rounded ease-in" : "hover:text-[#39338b] ease-in px-2"}
                        onClick={closeMenu}
                    >
                        About Us
                    </NavLink>

                    {user && (
                        <NavLink
                            to={portalPath}
                            className={({ isActive }) => isActive ? "bg-[#BF8B28] text-white -m-2 px-4 py-1 rounded ease-in" : "hover:text-[#39338b] ease-in px-2"}
                            onClick={closeMenu}
                        >
                            {portalLabel}
                        </NavLink>
                    )}

                    {user ? (
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="hover:text-[#39338b] ease-in px-2 text-left cursor-pointer"
                                style={{ color: "#BF8B28" }}
                            >
                                Log out
                            </button>
                        ) : (
                            <NavLink
                                to="/login"
                                className="hover:text-[#39338b] ease-in px-2"
                                style={{ color: "#BF8B28" }}
                                onClick={closeMenu}
                            >
                                Log in
                            </NavLink>
                        )}
                    </nav>
            )}

        </header>
    );
    
}

export default Header;