import React from "react";
import { CiSearch } from "react-icons/ci";
import { GiLevelFour } from "react-icons/gi";
import { IoIosChatbubbles } from "react-icons/io";
import { MdMenu } from "react-icons/md";
import { Link } from "react-router-dom";
import ResponsiveMenu from "./ResponsiveMenu";

function NavBarInterface () {
    const [open, setOpen] = React.useState(false);
    return (
    <>
        <nav>
            <div className="contenaire flex justify-between items-center py-8">
                {/* Logo section */}
                <div className="text-2xl flex items-center gap-2 font-bold px-5 ">
                    <GiLevelFour/>
                    <p className="text-secondary">Event's</p>
                </div>
                {/* Menu section */}
                <div className="hidden md:block">
                    <ul className="flex items-center gap-6 text-gray-600">
                        <li>
                            <Link className="inline-block py-1 px-3 hover:text-primary font-semibold no-underline" to="/Accueil Organisateur">
                                <i className="bi bi-house-fill me-1"></i> Accueil
                            </Link>
                        </li>
                        <li>
                            <Link className="inline-block py-1 px-3 hover:text-primary font-semibold no-underline" to="/Ajout Evenement">
                                <i className="bi bi-plus-circle me-1"></i> Créer evenement
                            </Link>
                        </li>
                        <li>
                            <Link className="inline-block py-1 px-3 hover:text-primary font-semibold no-underline" to="/Liste Evenement">
                                <i className="bi bi-list-ul me-1"></i> Liste evenements
                            </Link>
                        </li>
                        <li>
                            <Link className="inline-block py-1 px-3 hover:text-primary font-semibold no-underline" to="/Liste Achat">
                                <i className="bi bi-cart-check me-1"></i> Liste d'achats
                            </Link>
                        </li>
                        <li>
                            <Link className="inline-block py-1 px-3 hover:text-primary font-semibold no-underline" to="/Connexion">
                                <i className="bi bi-box-arrow-in-right me-1"></i>Se deconecter
                            </Link>
                        </li>
                    </ul>
                </div>
                {/* Icons section */}
                <div className="flex items-center gap-2">
                    <button className="text-2xl hover:bg-primary hover:text-blue rounded-full p-3 duration-200">
                        <CiSearch className=""/>
                    </button>
                    <button className="text-2xl hover:bg-primary hover:text-blue rounded-full p-3 duration-200">
                        <IoIosChatbubbles/>
                    </button>
                </div>
                
                {/* Mobile menu section */} 
                <div className="md:hidden" onClick={() =>
                setOpen(!open)}>
                    <MdMenu className="text-4xl"/>
                </div>
            </div>
        </nav>
        {/* Mobile sideBar menu section */}
        <ResponsiveMenu open={open}/>
    </>
    )
}
export default NavBarInterface;  