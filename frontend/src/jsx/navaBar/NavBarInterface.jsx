import React, { use, useEffect } from "react";
import { CiSearch } from "react-icons/ci";
import { GiLevelFour } from "react-icons/gi";
import { IoIosChatbubbles } from "react-icons/io";
import { MdMenu } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import ResponsiveMenu from "./ResponsiveMenu";

function NavBarInterface ({ onSearch }) {
    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const navigate = useNavigate();

    // Function to fetch events from the API
    const handleSearch = async () => {
        try {
            if (query.trim() !== "") {
                // rEDIRECTION VERS UNE PAGE VIDE SI CHAMP RECHERCHE VIDE
                navigate(`/recherche?query=${encodeURIComponent(query)}`); 
            }
        }catch (error) {
            console.error("Erreur lors de la recherche :", error);
    }
    };

   
    return (
    <>
        <nav>
            <div className="contenaire flex justify-between items-center mb-20">
                {/* Logo section */}
                <div className="text-2xl flex items-center gap-2 font-bold px-5 ">
                    <GiLevelFour/>
                    <p className="text-secondary">Event's</p>
                </div>
                {/* Menu section */}
                <div className="hidden md:block">
                    <ul className="flex items-center gap-5 text-gray-600">
                        <li><Link className="inline-block py-1 px-3 hover:text-primary font-semibold no-underline" to="/">Accueil</Link></li>
                        <li><Link className="inline-block py-1 px-3 hover:text-primary font-semibold no-underline" id="#About">A propos</Link></li>
                        <li><Link className="inline-block py-1 px-3 hover:text-primary font-semibold no-underline" to="/evenements">Événements</Link></li>
                        <li><Link className="inline-block py-1 px-3 hover:text-primary font-semibold no-underline" to="/Connexion">Connexion</Link></li>
                    </ul>
                </div>
                {/* Icons section */}
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        className="form-control border-1"
                        placeholder="Rechercher un événement..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()} // lancer recherche avec Entrée
                        style={{ width: "250px", outline: "none" }}
                    />
                    <button className="btn ms-2 rounded-pill"
                        onClick={handleSearch}>
                        <CiSearch className="me-2 text-primary fs-4" />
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