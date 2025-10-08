import React from "react";
import {motion , AnimatePresence} from "framer-motion";
import { Link } from "react-router-dom";
const ResponsiveMenu = ({ open }) => {
    return (
        <AnimatePresence mode="wait">
            {open && (
                <motion.div 
                    initial={{opacity: 0, y: -100 }}
                    animate={{opacity: 1, y: 0 }}
                    exit={{opacity: 0, y: -100 }}
                    transition={{ duration: 0.3}}
                    className="absolute top-20 left-0 w-full h-screen z-20">
                    <div className="test-xl font-semibold uppercase bg-orange text-white py-10 m-6 rounded-3xl">
                        <ul className="flex flex-col justify-center items-center gap-10">
                            <li><Link to="#">Home</Link></li>
                            <li><Link to="#">About</Link></li>
                            <li><Link to="#">Activity</Link></li>
                            <li><Link to="#">Login</Link></li>
                        </ul>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    ) 
}
export default ResponsiveMenu;