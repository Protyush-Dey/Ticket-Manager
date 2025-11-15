import { useState } from "react";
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
const DataTable = ({
  List,
  handlestatusedit,
  handleDelete,
  handleprioredit,
}: PropType) => {
  const [pagecount, setpagecount] = useState<number>(JSON.parse(sessionStorage.getItem("tablepage")||"0"));
  let paginationc = Math.ceil(List.length / 5);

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
      <div className="w-[100%] mx-auto overflow-x-auto ">
        <table className=" mx-auto w-[1000px] lg:w-[98%] rounded-[10px] table-auto  shadow-table dark:bg-gray-900 bg-gray-300 font-light overflow-hidden transition-colors duration-500">
          <thead className="bg-gray-200 dark:bg-gray-900">
            <tr>
              <th
                className="border dark:border-gray-700 border-gray-300 py-3 font-normal"
                scope="col"
              >
                S.No
              </th>
              <th
                className="border dark:border-gray-700 border-gray-300 py-3 font-normal"
                scope="col"
              >
                Id
              </th>
              <th
                className="border dark:border-gray-700 border-gray-300 py-3 font-normal "
                scope="col"
              >
                Date
              </th>
              <th
                className="border dark:border-gray-700 border-gray-300 py-3 font-normal "
                scope="col"
              >
                Time
              </th>
              <th
                className="border dark:border-gray-700 border-gray-300 py-3 font-normal "
                scope="col"
              >
                Title
              </th>
              <th
                className="border dark:border-gray-700 border-gray-300 py-3 font-normal "
                scope="col"
              >
                Priority
              </th>
              <th
                className="border dark:border-gray-700 border-gray-300 py-3 font-normal "
                scope="col"
              >
                Status
              </th>
              <th
                className="border dark:border-gray-700 border-gray-300 py-3 font-normal "
                scope="col"
              >
                Decription
              </th>
              <th
                className="border dark:border-gray-700 border-gray-300 py-3 font-normal "
                scope="col"
              >
                Action
              </th>
              <th
                className="border dark:border-gray-700 border-gray-300 py-3 font-normal "
                scope="col"
              >
                More
              </th>
            </tr>
          </thead>
          {!(List.length == 0) ? (
            <tbody className=" ">
              {List.slice(pagecount * 5, (pagecount + 1) * 5).map((e, i) => (
                <tr
                  className="bg-white hover:bg-gray-50  dark:border-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600"
                  key={i + pagecount * 10 + 1}
                >
                  <td className="border border-gray-300 py-2  font-normal text-center  dark:border-gray-900">
                    {i + pagecount * 5 + 1}
                  </td>
                  <td
                    className="border border-gray-300 py-2 font-normal  cursor-pointer text-center  dark:border-gray-900"
                    scope="col"
                  >
                    <PopUp text={e?.id}>
                      <Link to={`/detail/${e.id}`}>
                        {" "}
                        {e?.id}
                        {}
                      </Link>
                    </PopUp>
                  </td>
                  <td
                    className="border border-gray-300 py-2 font-normal text-center  dark:border-gray-900"
                    scope="col"
                  >
                    {e?.date}
                  </td>
                  <td
                    className="border border-gray-300 py-2 font-normal text-center  dark:border-gray-900"
                    scope="col"
                  >
                    {handleTime(e?.time)}
                  </td>
                  <td
                    className="border border-gray-300 py-2 font-normal text-center  dark:border-gray-900 cursor-pointer"
                    scope="col"
                  >
                    <PopUp text={e?.title}>
                      {handleDescription(e?.title, 15)}
                    </PopUp>
                  </td>
                  <td
                    className="border border-gray-300 font-normal text-center  dark:border-gray-900"
                    scope="col"
                  >
                    <select
                      name="status"
                      value={e?.priority}
                      className={`text-white outline-none border-1 border-black p-[2px] rounded-[5px] cursor-pointer ${
                        e?.priority == "High"
                          ? "bg-lime-500"
                          : e?.priority == "Medium"
                          ? "bg-blue-500"
                          : "bg-red-500"
                      } mx-[5px]`}
                      onChange={(ele) =>
                        handleprioredit(e.id, ele.target.value)
                      }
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
                  </td>
                  <td
                    className="border border-gray-300 py-2 p-0 font-normal text-center  dark:border-gray-900"
                    scope="col"
                  >
                    <select
                      name="status"
                      value={e.status}
                      className="outline-none border-1 p-[2px] rounded-[5px] cursor-pointer mx-[5px]"
                      onChange={(ele) =>
                        handlestatusedit(e.id, ele.target.value)
                      }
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
                  </td>
                  <td
                    className="border border-gray-300 py-2 font-normal  w-fit text-center cursor-pointer dark:border-gray-900"
                    scope="col"
                  >
                    <PopUp text={e.desc}>
                      {handleDescription(e?.desc, 30)}
                    </PopUp>
                  </td>
                  <td
                    className=" flex justify-between border border-gray-300 py-[11px]  dark:border-gray-900  gap-[5px] font-normal px-[10px] space-x-2 h-[66px]"
                    scope="col"
                  >
                    <PopConfirmButton handleAction={() => handleDelete(e.id)} />
                  </td>
                  <td
                    className=" border border-gray-300 py-2 font-normal  dark:border-gray-900 cursor-pointer relative text-center"
                    scope="col"
                  >
                    <div>
                      <EyeOutlined
                        style={{ fontSize: "18px" }}
                        onClick={() => handlenav(e.id, e)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          ) : null}
        </table>
      </div>
      {List.length == 0 ? (
        <h1 className="w-fit text-[18px] md:text-[25px] text-red-500 mx-auto my-[20px]">
          No ticket found!
        </h1>
      ) : null}

      <div className="flex gap-[20px] mt-[30px] items-center justify-end w-[90%] mx-auto">
        <button
          onClick={() => {
            setpagecount(pagecount - 1);
            sessionStorage.setItem("tablepage", JSON.stringify(pagecount + 1));
          }}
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
              onClick={() => {
                sessionStorage.setItem(
                  "tablepage",
                  JSON.stringify(i)
                );
                setpagecount(i);
              }}
              key={i + 1}
            >
              {i + 1}
            </button>
          ))}
        <button
          onClick={() => {
            sessionStorage.setItem("tablepage", JSON.stringify(pagecount + 1));
            setpagecount(pagecount + 1);
          }}
          disabled={pagecount == Math.ceil(paginationc - 1) || List.length == 0}
          className={`${
            pagecount == Math.ceil(paginationc - 1) || List.length == 0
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

export default DataTable;
