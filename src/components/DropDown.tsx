import { useState } from "react";
type propType = {
  element: { name: string; value: string }[];
  setvalue: React.Dispatch<React.SetStateAction<string>>;
};
const DropDown = ({ element, setvalue }: propType) => {
  const [Drop, setDrop] = useState<boolean>(false);
  const [drophead, setdrophead] = useState<string>(element[0].name);

  const handlepriorityFilter = (e: React.MouseEvent<HTMLLIElement>) => {
    setvalue(
      e.currentTarget.dataset.key
        ? e.currentTarget.dataset.key.toString()
        : element[0].value
    );
    setdrophead(
      e.currentTarget.dataset.value
        ? e.currentTarget.dataset.value.toString()
        : element[0].name
    );
    setDrop(false);
  };
  return (
    <div
      className="shadow-card p-[7px] px-[10px] rounded-[10px] relative cursor-pointer w-[100%] dark:bg-gray-900 transition-colors duration-500 bg-white "
      onMouseEnter={() => setDrop(true)}
      onMouseLeave={() => setDrop(false)}
    >
      <div className="flex items-center w-full justify-between group z-19 ">
        <p className="text-[13px]">{drophead}</p>
        <i className={` ${
            Drop ? "rotate-180" : null
          } cursor-pointer group-hover:rotate-180 duration-200 w-[13px] fa-solid fa-caret-down`}></i>
      </div>
      {Drop ? (
        <ul className="absolute top-[40px] dark:bg-gray-900 bg-white w-full left-0 rounded-[10px] shadow-card overflow-hidden z-21">
          {element.map((e, i) => (
            <li
              className="cursor-pointer delay-75 dark:hover:bg-gray-500 hover:bg-gray-200  p-[10px]"
              data-key={e.value}
              data-value={e.name}
              onClick={handlepriorityFilter}
              key={i + 1}
            >
              {e.name}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default DropDown;
