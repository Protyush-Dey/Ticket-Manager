import {useState } from "react";
import { type TypeOfData } from "../App";
import { Link, useNavigate } from "react-router";
import { EyeOutlined } from "@ant-design/icons";
import PopConfirmButton from "./PopConfirmButton";
import PopUp from "./PopUp";
type PropType = {
  List: TypeOfData[];
  handleDelete: (id: string) => void;
  handlestatusedit: (id: string, status: string) => void;
  handleprioredit: (id: string, status: string) => void;
};
const DataCard = ({
  List,
  handlestatusedit,
  handleDelete,
  handleprioredit,
}: PropType) => {
  const [pagecount, setpagecount] = useState<number>(0);
  let paginationc = Math.ceil(List.length / 4);

  const handleDescription = (value: string | undefined, limit: number) => {
    if (value && value.length <= limit) {
      return value;
    }
    let desvalue: string = value ? value.slice(0, limit - 3) : "";
    desvalue = desvalue + "...";
    return desvalue;
  };

  const handleTime = (value: string | undefined) => {
    if (value && value.length > 10) {
      return (
        value.slice(0, 5) + " " + value.slice(value.length - 2, value.length)
      );
    } else {
      let desvalue: string = value ? value.slice(0, 4) : "";
      return (
        "0" + desvalue + " " + value?.slice(value.length - 2, value.length)
      );
    }
  };
  const navigate = useNavigate();
  const handlenav = (id: string, TicketData: TypeOfData) => {
    navigate(`/detail/${id}`, { state: { page: TicketData } });
  };
  return (
    <div className="w-[100%] mx-auto md:text-[16px] text-[13px] ">
      <div className="w-[100%] mx-auto">
        {!(List.length == 0) ? (
          <div className="w-full mx-auto grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 place-items-center ">
            {List.slice(pagecount * 4, (pagecount + 1) * 4).map((e, i) => (
              <div
                className=" shadow-nav w-fit p-[10px] flex flex-col gap-[20px] rounded-[15px] my-[20px] dark:bg-gray-900"
                key={1 + i}
              >
                <PopUp text={e.title}>
                  <h3 className="text-[22px] cursor-pointer">
                    Title: {handleDescription(e.title, 20)}
                  </h3>
                </PopUp>
                <PopUp text={e.id}>
                    <Link to={`/detail/${e.id}`}>
                  <p className="text-[18px] cursor-pointer">
                    Id: {e?.id}
                  </p></Link>
                </PopUp>
                <div className="flex justify-between">
                  <p className="text-[18px]">Date: {e.date}</p>
                  <p className="text-[18px]">Time {handleTime(e?.time)}</p>
                </div>
                <div className="flex flex-col ">
                  <p className="text-[18px]">Desc:</p>
                  <PopUp text={e.desc}>
                    <p className="text-[18px] cursor-pointer">
                      {handleDescription(e.desc, 30)}
                    </p>
                  </PopUp>
                </div>
                <div className="flex gap-[10px] items-center">
                  <select
                    name="status"
                    value={e?.priority}
                    className={`text-white outline-none border-1 border-black p-[2px] h-fit rounded-[5px] cursor-pointer ${
                      e?.priority == "High"
                        ? "bg-lime-500"
                        : e?.priority == "Medium"
                        ? "bg-blue-500"
                        : "bg-red-500"
                    } mx-[5px] `}
                    onChange={(ele) => handleprioredit(e.id, ele.target.value)}
                  >
                    <option
                      value="High"
                      className="p-[5px] bg-gray-200 cursor-pointer text-black "
                    >
                      High
                    </option>
                    <option
                      value="Medium"
                      className="p-[5px] bg-gray-200 cursor-pointer text-black"
                    >
                      Medium
                    </option>
                    <option
                      value="Low"
                      className="p-[5px] bg-gray-200 cursor-pointer text-black col"
                    >
                      Low
                    </option>
                  </select>

                  <select
                    name="status"
                    value={e.status}
                    className="outline-none border-1 p-[2px] rounded-[5px] cursor-pointer mx-[5px] h-fit"
                    onChange={(ele) => handlestatusedit(e.id, ele.target.value)}
                  >
                    <option
                      value="Open"
                      className="p-[5px] bg-gray-200 cursor-pointer dark:bg-gray-400"
                    >
                      Open
                    </option>
                    <option
                      value="In Progress"
                      className="p-[5px] bg-gray-200 cursor-pointer dark:bg-gray-400"
                    >
                      In Progress
                    </option>
                    <option
                      value="Resolved"
                      className="p-[5px] bg-gray-200 cursor-pointer dark:bg-gray-400"
                    >
                      Resolved
                    </option>
                  </select>
                  <PopConfirmButton handleAction={() => handleDelete(e.id)} />
                  <EyeOutlined
                    style={{ fontSize: "18px" }}
                    onClick={() => handlenav(e.id, e)}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : <h1 className="w-fit text-[18px] md:text-[25px] text-red-500 mx-auto my-[20px]">
          No ticket found!
        </h1>}
      </div>
      

      <div className="flex gap-[20px] mt-[30px] items-center justify-end w-[90%] mx-auto">
        <button
          onClick={() => setpagecount(pagecount - 1)}
          disabled={pagecount == 0}
          className={`${
            pagecount == 0 ? "text-gray-300" : null
          } cursor-pointer`}
        >
          <i className="fa-solid fa-caret-down rotate-90"></i>
        </button>
        {Array(paginationc)
          .fill(null)
          .map((_, i) => (
            <button
              className={`border-1 p-[5px] w-[30px] cursor-pointer ${
                pagecount == i ? "bg-blue-600" : null
              } ${pagecount == i ? "text-white" : null}`}
              onClick={() => setpagecount(i)}
              key={i + 1}
            >
              {i + 1}
            </button>
          ))}
        <button
          onClick={() => setpagecount(pagecount + 1)}
          disabled={
            pagecount == Math.ceil(paginationc - 1) || List.length == 0
          }
          className={`${
            pagecount == Math.ceil(paginationc /4  - 1) || List.length == 0
              ? "text-gray-300"
              : null
          } cursor-pointer`}
        >
         <i className="fa-solid fa-caret-down rotate-270"></i>
        </button>
      </div>
    </div>
  );
};

export default DataCard;