import { useState, type ReactNode } from "react";

type proptype = {
  text: string;
  children: ReactNode;
};
const PopUp = ({ text, children }: proptype) => {
  const [popOpen, setpopopen] = useState<boolean>(false);
  return (
    <div className="relative ">
      <div
        onMouseOver={() => setpopopen(true)}
        onMouseLeave={() => setpopopen(false)}
      >
        {children}
      </div>
      <div
        className={`${
          popOpen ? "block" : "hidden"
        } z-[100] absolute w-[250px] -top-[50px] shadow-card bg-white p-[5px] rounded-[5px] text-center dark:bg-gray-900`}
      >
        {text}
      </div>
    </div>
  );
};

export default PopUp;
