import { useState } from "react";
import { useTheme } from "../context/ThemeChange";
import { Link } from "react-router";

interface propType {
  addbutton: boolean;
  formOpen: () => void;
}
const Navbar = ({ addbutton, formOpen }: propType) => {
  const [hamopen, setHamopen] = useState<boolean>(false);
  const handleopen = () => {
    setHamopen(!hamopen);
  };
  const { themeMode, lightTheme, darkTheme } = useTheme();

  const ThemeChange = () => {
    const darkModeStatus = themeMode;
    if (darkModeStatus == "light") {
      darkTheme();
    } else {
      lightTheme();
    }
  };
  return (
    <div className="fixed w-full top-0 z-[40]">
      <div className="flex justify-between items-center p-[20px] sm:px-[40px] transition-colors duration-500 dark:bg-gray-900 bg-white max-w-[2000px] mx-auto   shadow-nav text-[16px] dark:text-white">
        <h1 className="text-2xl sm:text-3xl  md:text-4xl font-medium font-logo">
          Ticket Manager
        </h1>
        {addbutton ? (
          <div>
            <div className=" hidden sm:flex gap-[50px] items-center">
              <button
                className="group p-[10px]  bg-lime-400 rounded-md cursor-pointer hover:bg-lime-500 duration-100 text-black "
                onClick={formOpen}
              >
                Add Ticket{" "}
                <i className="fa-solid fa-plus group-hover:rotate-360 duration-500"></i>
              </button>
              {!(themeMode == "dark") ? (
                <button
                  className="group  shadow-card  w-[40px] h-[40px] cursor-pointer duration-100 rounded-[50%]"
                  onClick={ThemeChange}
                >
                  <i className="fa-solid fa-moon fa-spin"></i>
                </button>
              ) : (
                <button
                  className="group  shadow-darkCard  w-[40px] h-[40px] cursor-pointer  rounded-[50%]"
                  onClick={ThemeChange}
                >
                  <i className="fa-solid fa-sun fa-spin "></i>
                </button>
              )}
            </div>
            <div className="sm:hidden">
              <i
                className={`fa-solid fa-bars ${!hamopen ? "block" : "hidden"}`}
                onClick={handleopen}
              ></i>

              <div
                className={`dark:bg-gray-800 bg-gray-300  absolute w-full h-[100vh] p-[20px] top-0 left-0 flex flex-col items-start gap-[50px] ${
                  hamopen
                    ? "-translate-x-0 opacity-100 visible"
                    : "translate-x-full opacity-0 invisible"
                } transform transition-all duration-700 ease-in-out`}
              >
                <div className="w-full flex items-center justify-between">
                  <h3 className="text-2xl font-logo">Ticket Manager</h3>
                  <i className="fa-solid fa-xmark " onClick={handleopen}></i>
                </div>
                <div className="w-full flex flex-col items-center gap-[30px]">
                  <p
                    onClick={() => {
                      handleopen();
                      formOpen();
                    }}
                  >
                    Add Ticket <i className="fa-solid fa-plus "></i>
                  </p>
                  <p onClick={ThemeChange}>
                    Theme{" "}
                    {!(themeMode == "dark") ? (
                      <i className="fa-regular fa-moon "></i>
                    ) : (
                      <i className="fa-regular fa-sun "></i>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex gap-[20px] md:gap-[50px] items-center">
              <Link to="/">
                <button className="group w-[40px] h-[40px] border-2 border-blue-500 cursor-pointer hover:bg-blue-500 duration-100 dark:text-white text-black rounded-[50%] ease-in-out  ">
                  <i className="fa-solid fa-arrow-left"></i>
                </button>
              </Link>
              {!(themeMode == "dark") ? (
                <button
                  className="group  shadow-card  w-[40px] h-[40px] cursor-pointer duration-100 rounded-[50%]"
                  onClick={ThemeChange}
                >
                  <i className="fa-solid fa-moon fa-spin"></i>
                </button>
              ) : (
                <button
                  className="group  shadow-darkCard  w-[40px] h-[40px] cursor-pointer duration-500 rounded-[50%]"
                  onClick={ThemeChange}
                >
                  <i className="fa-solid fa-sun fa-spin"></i>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
