import { useLocation, useParams } from "react-router";
import Navbar from "../components/Navbar";
import type { TypeOfData } from "../App";
import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import EditDropDown from "../components/EditDropdown.tsx";
import { toast, ToastContainer } from "react-toastify";

const FullDetail = () => {
  const ticketid = useParams();
  const location = useLocation();
  const [Ddata, setDdata] = useState<TypeOfData>(() => {
    const a = localStorage.getItem("ticket");
    const data: TypeOfData[] = a ? JSON.parse(a) : [];
    return data.find((e) => e.id == ticketid.ticketid) || location.state.page;
  });
  const [prior, setprior] = useState<string>(Ddata.priority);
  const [status, setstatus] = useState<string>(Ddata.status);
  let priority = ["High", "Medium", "Low"];
  let stat = ["Open", "In Progress", "Resolved"];
  const [message, setmessage] = useState<{ name: string; text: string }>({
    name: "",
    text: "",
  });
  useEffect(() => {
    let a = localStorage.getItem("ticket");
    let data: TypeOfData[] = a ? JSON.parse(a) : [];

    if (data.length != 0) {
      data.forEach((e) => {
        if (e.id == ticketid.ticketid) {
          setDdata(e);
          setprior(e.priority);
          setstatus(e.status);
        }
      });
    }
  }, []);

  useEffect(() => {

    if (!Ddata) return;
    const a = localStorage.getItem("ticket");
    const fullList: TypeOfData[] = a ? JSON.parse(a) : [];

    const updatedDdata: TypeOfData = {
      ...Ddata,
      priority: prior,
      status: status,
    };
    const updatedList = fullList.map((item) =>
      item.id === ticketid.ticketid ? updatedDdata : item
    );
    localStorage.setItem("ticket", JSON.stringify(updatedList));
    if (prior !== Ddata.priority) {
      toast.success("Priority updated successfully");
    }
    if (status !== Ddata.status) {
      toast.success("Status updated successfully");
    }
    setDdata((prev) => ({ ...prev, priority: prior, status: status }));
  }, [prior, status]);

  const handlechange = (
    e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>
  ) => {
    setmessage((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const handleconmmentsubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (message.name.trim() == "" || message.text.trim() == "") {
      toast.error("Fill the form First");
      return;
    }
    if (!Ddata) return;
    const a = localStorage.getItem("ticket");
    const fullList: TypeOfData[] = a ? JSON.parse(a) : [];
    const updatedComments = [...(Ddata.comment || []), message];

    const updatedDdata: TypeOfData = {
      ...Ddata,
      comment: updatedComments,
    };
    setDdata(updatedDdata);

    const updatedList = fullList.map((item) =>
      item.id === Ddata.id ? updatedDdata : item
    );
    localStorage.setItem("ticket", JSON.stringify(updatedList));
    setmessage({ name: "", text: "" });
    toast.success("Comment added successfully");
  };
  return (
    <>
      <ToastContainer />
      <Navbar addbutton={false} formOpen={() => {}} />
      <div className="max-w-[2000px] mx-auto dark:text-gray-50">
        <div className=" w-[90%] sm:w-[70%] mx-auto p-[20px] my-[20px]">
          <ul className="flex w-full justify-between items-center">
            <li className="relative">
              <i className="fa-solid fa-circle-check text-xl sm:text-2xl text-blue-400"></i>{" "}
              <p className="absolute text-[13px] sm:text-[16px] -left-[10px] ">
                Open
              </p>
            </li>
            {status == "Resolved" || status == "In Progress" ? (
              <li className="h-[2px] w-[100%] bg-blue-400"></li>
            ) : (
              <li className="h-[1px] w-[100%] bg-black dark:bg-white"></li>
            )}{" "}
            <li className="relative">
              {status == "Resolved" || status == "In Progress" ? (
                <i className="fa-solid fa-circle-check text-xl sm:text-2xl text-blue-400"></i>
              ) : (
                <i className="fa-regular fa-circle text-xl sm:text-2xl text-blue-400"></i>
              )}
              <p className="absolute text-[13px] sm:text-[16px] -left-[10px] ">
                Inprogress
              </p>
            </li>
            {status == "Resolved" ? (
              <li className="h-[2px] w-[100%] bg-blue-400"></li>
            ) : (
              <li className="h-[1px] w-[100%] bg-black dark:bg-white"></li>
            )}
            <li className="relative">
              {status == "Resolved" ? (
                <i className="fa-solid fa-circle-check text-xl sm:text-2xl text-blue-400"></i>
              ) : (
                <i className="fa-regular fa-circle text-xl sm:text-2xl text-blue-400"></i>
              )}
              <p className="absolute text-[13px] sm:text-[16px] -left-[10px] ">
                Resolved
              </p>
            </li>
          </ul>
        </div>

        <div className="p-[20px] md:p-[40px] w-[95%] lg:w-[85%] mx-auto flex flex-col gap-[50px]">
          <div className="flex flex-col md:flex-row justify-between h-auto gap-8 md:gap-10 p-6 sm:p-8 dark:bg-gray-900 dark:text-white border border-gray-700 rounded-xl shadow-xl">
            <div className="flex flex-col gap-6 w-full md:w-[60%] md:pr-8 border-b md:border-b-0 md:border-r border-gray-700 pb-6 md:pb-0">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold  leading-tight">
                <span className="block text-base sm:text-xl font-medium text-gray-400 mb-1">
                  Title:
                </span>
                {Ddata?.title}
              </h3>

              <div className="flex flex-col gap-3 w-full mt-2 p-4 dark:bg-gray-800 rounded-lg border border-gray-700">
                <h3 className="text-lg font-bold dark:text-gray-100 border-b border-gray-700 pb-1">
                  Description:
                </h3>
                <p className="text-sm dark:text-gray-300 leading-relaxed text-justify">
                  {Ddata?.desc}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6 w-full md:w-[40%]">
              <p className="text-sm dark:text-gray-400 border-b border-gray-800 pb-2">
                <span className="font-semibold dark:text-gray-200 mr-2">
                  ID:{" "}
                </span>
                {Ddata?.id}
              </p>

              <div className="flex items-center gap-6 text-sm font-medium dark:text-gray-400 justify-between">
                <p>
                  <span className="font-semibold dark:text-gray-200 mr-2">
                    Date:{" "}
                  </span>
                  {Ddata?.date}
                </p>
                <p>
                  <span className="font-semibold dark:text-gray-200 mr-2">
                    Time:{" "}
                  </span>
                  {Ddata?.time}
                </p>
              </div>

              <hr className="border-gray-700 my-2" />

              <div className="flex gap-[10px] justify-between w-full sm:flex-row flex-col">
                <div className="w-full sm:w-1/2 flex flex-col gap-[10px]">
                  <p>Priority :</p>
                  <div
                    className={`${
                      prior === "High"
                        ? "bg-green-500 hover:bg-green-400"
                        : prior === "Medium"
                        ? "bg-blue-600 hover:bg-blue-500"
                        : "bg-red-500 hover:bg-red-400"
                    } w-full rounded-md shadow-lg transition duration-200  font-semibold`}
                  >
                    <EditDropDown
                      element={priority}
                      setvalue={setprior}
                      initialvalue={prior}
                    />
                  </div>
                </div>
                <div className="w-full sm:w-1/2 flex flex-col gap-[10px]">
                  <p>Status :</p>
                  <div
                    className={`bg-yellow-400 hover:bg-yellow-500 w-full rounded-md shadow-lg transition duration-200  font-semibold`}
                  >
                    <EditDropDown
                      element={stat}
                      setvalue={setstatus}
                      initialvalue={status}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between h-auto gap-8 md:gap-10 p-6 sm:p-8 dark:bg-gray-900 dark:text-white border border-gray-700 rounded-xl shadow-xl">

          <div className="flex flex-col gap-[20px] md:gap-[30px] text-[18px] w-[90%] mx-auto">
            <h3 className="text-2xl">Comments:</h3>
            {Ddata?.comment.map((e, i) => (
              <div
                className="shadow-nav w-[85%] mx-auto p-[10px] rounded-[10px] flex flex-col gap-[15px] px-[20px] dark:bg-gray-700"
                key={1 + i}
              >
                <div className=" flex items-center gap-[10px] ">
                  <div className="w-[30px] h-[30px] rounded-[50%] bg-gray-300 flex items-center justify-center">
                    <i className="fa-solid fa-user rounded-[50%] overflow-hidden"></i>
                  </div>
                  <h1 className="h-full -100 text-base md:text-lg ">
                    {e?.name}{" "}
                  </h1>
                </div>
                <p className="h-full text-[13px] w-[100%] text-wrap">
                  {e?.text}
                </p>
              </div>
            ))}
            {Ddata?.comment.length == 0 ? (
              <h1 className="text-red-500 text-center text-2xl">
                No comments yet
              </h1>
            ) : null}
          </div>
</div>
          <form
            action=""
            onSubmit={(e) => handleconmmentsubmit(e)}
            className="w-[95%] md:w-[65%] mx-auto flex flex-col gap-[30px] text-[16px] my-[20px]  dark:bg-gray-900 dark:text-white border border-gray-700 rounded-xl shadow-xl p-[20px]"
          >
            <h2 className="text-center md:text-3xl text-2xl">Add Comments</h2>
            <div className="flex flex-col gap-[10px]">
              <label htmlFor="name">Name :</label>
              <input
                className="border-[1px] p-[5px] px-[7px] rounded-[5px] shadow-nav outline-none dark:border-gray-400 dark:shadow-darkCard dark:bg-gray-700"
                type="name"
                name="name"
                placeholder="Enter name"
                value={message.name}
                onChange={(e) => handlechange(e)}
              />
            </div>
            <div className="flex flex-col gap-[10px]">
              <label htmlFor="text">Message :</label>
              <textarea
                name="text"
                onChange={(e) => handlechange(e)}
                value={message.text}
                className="border-[1px] p-[20px] rounded-[5px] shadow-nav outline-none resize-none h-[150px] sm:h-[200px] dark:border-gray-400 dark:shadow-darkCard dark:bg-gray-700"
                placeholder="Enter message"
              ></textarea>
            </div>
            <button className="cursor-pointer p-[5px] px-[15px] mx-auto bg-blue-400 hover:bg-blue-500 rounded-[5px] duration-75  w-[50%]">
              Submit
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default FullDetail;
