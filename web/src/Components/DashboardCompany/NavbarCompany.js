import React, { useContext } from 'react';
import { FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from '../../context/ThemeContextProvider';
 
const NavbarCompany = () => {
  const ctx = useContext(ThemeContext) || {};
  const theme = ctx.theme ?? 'light';
  const toogleTheme = typeof ctx.toogleTheme === 'function' ? ctx.toogleTheme : () => {};
 
  return (
    <div className="bg-transparent text-gray-900 border-b border-gray-500 p-4 mb-5 flex justify-between items-center dark:border-gray-600 dark:bg-transparent dark:text-white">
      <div className="flex items-center space-x-3">
        <img
            src="/assets/img/avatar2.jpg"
            alt="Avatar"
            className="w-10 h-10 rounded-full object-cover" />
        <span className="font-semibold text-lg text-gray-900 dark:text-white">Username</span>
      </div>
      <button className="text-3xl text-dark" onClick={toogleTheme}>
        {theme === "light" ? <FaMoon /> : <FaSun />}
      </button>
    </div>
  );
};
 
export default NavbarCompany;