import { useState } from "react";
type propType = {
  element: string[];
  setvalue: React.Dispatch<React.SetStateAction<string>>;
  initialvalue: string;
};
const EditDropDown = ({ element, setvalue, initialvalue }: propType) => {
  const [Drop, setDrop] = useState<boolean>(false);
  const [drophead, setdrophead] = useState<string>(initialvalue);

  const handlepriorityFilter = (e: React.MouseEvent<HTMLLIElement>) => {
    setvalue(
      e.currentTarget.dataset.key
        ? e.currentTarget.dataset.key.toString()
        : element[0]
    );
    setdrophead(
      e.currentTarget.dataset.key
        ? e.currentTarget.dataset.key.toString()
        : initialvalue
    );
    setDrop(false);
  };
  return (
    <div
      className="shadow-card p-[7px] px-[10px] rounded-[10px] relative cursor-pointer w-[100%] "
      onMouseEnter={() => setDrop(true)}
      onMouseLeave={() => setDrop(false)}
    >
      <div className="flex items-center w-full justify-between group z-19">
        <p className="text-[13px] lg:text-[16px]">{drophead}</p>
        <i className={` ${
            Drop ? "rotate-180" : null
          } cursor-pointer group-hover:rotate-180 duration-200 w-[13px] fa-solid fa-caret-down`}></i>{" "}
      </div>
      {Drop ? (
        <ul className="absolute top-[40px]  dark:bg-gray-900 bg-white w-full left-0 rounded-[10px] shadow-card overflow-hidden z-21">
          {element.map((e, i) => (
            <li
              className="cursor-pointer delay-75 dark:hover:bg-gray-500 hover:bg-gray-200 p-[10px]"
              data-key={e}
              onClick={handlepriorityFilter}
              key={i + 1}
            >
              {e}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default EditDropDown;
