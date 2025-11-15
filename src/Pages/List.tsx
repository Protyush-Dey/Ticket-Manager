import { useState, useEffect } from "react";
import InputForm from "../components/InputForm";
import type { TypeOfData } from "../App";
import Navbar from "../components/Navbar";
import DropDown from "../components/DropDown";
import CountCard from "../components/CountCard";
import DataTable from "../components/DataTable";
import { toast, ToastContainer } from "react-toastify";
import DataCard from "../components/DataCard";
const List = () => {
  const [form, setForm] = useState<boolean>(false);
  const [istable, setistable] = useState<boolean>(true);
  const [dropcount, setdropcount] = useState<boolean>(false);
  const [titlesort, setTitlesort] = useState<string>("");
  const [statussort, setstatussort] = useState<string>("");
  const [prioritysort, setprioritysort] = useState<string>("");
  const [fulllist, setfullList] = useState<TypeOfData[]>([]);
  const [list, setList] = useState<TypeOfData[]>([]);

  let priority = [
    { name: "All Priority", value: "" },
    { name: "High", value: "High" },
    { name: "Medium", value: "Medium" },
    { name: "Low", value: "Low" },
  ];
  let status = [
    { name: "All Status", value: "" },
    { name: "Open", value: "Open" },
    { name: "In Progress", value: "In Progress" },
    { name: "Resolved", value: "Resolved" },
  ];

  const formOpen = () => {
    setForm(true);
    console.log("hi");
  };
  const formClose = () => {
    setForm(false);
  };
  const getData = () => {
    const a = localStorage.getItem("ticket");
    let data: TypeOfData[] = a ? JSON.parse(a) : [];
    setfullList(data);
    data = data.filter((ele) => ele.title.includes(titlesort));
    data = data.filter((ele) => ele.priority.includes(prioritysort));
    data = data.filter((ele) => ele.status.includes(statussort));
    setList(data);
  };
  useEffect(() => {
    getData();
  }, [titlesort, statussort, prioritysort, form]);
  const handleDelete = (id: string) => {
    let data: TypeOfData[] = fulllist ? fulllist : [];
    data = data?.filter((ele) => ele?.id != id);
    console.log(data);
    console.log("hi");
    localStorage.setItem("ticket", JSON.stringify(data));
    
    getData();
    toast.success("Deleted");
  };
  const handlestatusedit = (id: string, status: string) => {
    let data: TypeOfData[] = fulllist ? fulllist : [];
    data.map((e) => {
      if (e.id == id) {
        if (e.status == status) {
          return;
        }
        e.status = status;
      }
    });
    console.log(data);
    console.log("hi");
    localStorage.setItem("ticket", JSON.stringify(data));
    data = data.filter((ele) => ele.title.includes(titlesort));
    data = data.filter((ele) => ele.priority.includes(prioritysort));
    data = data.filter((ele) => ele.status.includes(statussort));
    console.log(data);
    setList(data);
    toast.success("Status updated successfully");
  };
  const handleprioredit = (id: string, prior: string) => {
    let data: TypeOfData[] = fulllist ? fulllist : [];
    data.map((e) => {
      if (e.id == id) {
        if (e.priority == prior) {
          return;
        }
        e.priority = prior;
      }
    });
    console.log(data);
    console.log("hi");
    localStorage.setItem("ticket", JSON.stringify(data));
    data = data.filter((ele) => ele.title.includes(titlesort));
    data = data.filter((ele) => ele.priority.includes(prioritysort));
    data = data.filter((ele) => ele.status.includes(statussort));
    console.log(data);
    setList(data);
    toast.success("Priority updated successfully");
  };

  let count = [
    { cardTitle: "Total Ticket", count: fulllist?.length },
    {
      cardTitle: "Open",
      count: fulllist?.filter((e) => e.status == "Open").length,
    },
    {
      cardTitle: "In Progress",
      count: fulllist?.filter((e) => e.status == "In Progress").length,
    },
    {
      cardTitle: "Resolved",
      count: fulllist?.filter((e) => e.status == "Resolved").length,
    },
    {
      cardTitle: "High",
      count: fulllist?.filter((e) => e.priority == "High").length,
    },
    {
      cardTitle: "medium",
      count: fulllist?.filter((e) => e.priority == "Medium").length,
    },
    {
      cardTitle: "low",
      count: fulllist?.filter((e) => e.priority == "Low").length,
    },
  ];
  const istableHandler = (type :boolean)=>{
    setistable(type)
    localStorage.setItem("istable" , JSON.stringify(type))
  }
  useEffect(()=>setistable(JSON.parse(localStorage.getItem("istable")|| "true")) ,[])
  return (
    <div className=" transition-colors duration-500 dark:text-white ">
      <Navbar formOpen={formOpen} addbutton={true} />
      <InputForm
        formClose={formClose}
        setList={setList}
        setfullList={setfullList}
        form={form}
      />
      <ToastContainer />

      <div className="flex flex-col items-center max-w-[2000px] mx-auto">
        <div className="text-[16px] flex flex-col md:flex-row w-full mx-auto p-[20px] items-center justify-center gap-[30px] md:gap-[50px]">
          <div className="shadow-card h-fit flex items-center justify-between w-full md:w-[500px] p-[5px] px-[10px] rounded-[10px]  dark:bg-gray-900">
            <input
              type="text"
              placeholder="Search by title name 🔍"
              className=" outline-none p-[3px] w-[95%] placeholder-black/50 dark:placeholder-white/50"
              value={titlesort}
              onChange={(e) => setTitlesort(e.target.value)}
            />
            <i
              className="fa-solid fa-xmark text-[16px] cursor-pointer "
              onClick={() => setTitlesort("")}
            ></i>
          </div>
          <div className="md:w-[45%] w-full flex md:gap-[50px] gap-[10px] items-center">
            <DropDown element={status} setvalue={setstatussort} />
            <DropDown element={priority} setvalue={setprioritysort} />

            <div className="sm:hidden relative">
              <i
                className="fa-solid fa-ellipsis-vertical text-[16px]"
                onMouseEnter={() => setdropcount(!dropcount)}
                onMouseOut={() => setdropcount(!dropcount)}
              ></i>
              {!dropcount ? null : (
                <div className="dark:bg-gray-700/70 bg-gray-300/80 absolute w-[200px] h-fit p-[20px] top-0 right-0 flex flex-col items-start gap-[30px] z-[10] rounded-[10px] overflow-hidden">
                  <ul className="w-full flex flex-col gap-[10px]">
                    {count.map((e, i) => (
                      <li className="flex justify-between" key={i + 1}>
                        <p>{e.cardTitle}</p>
                        <p>{e.count}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="hidden sm:grid grid-cols-4 lg:grid-cols-7 w-[90%] p-[20px] place-content-center ">
          {count.map((ele, i) => (
            <CountCard countvalue={ele} key={i + 1} />
          ))}
        </div>
      </div>
      <div className="max-w-[2000px] mx-auto p-[20px]  flex flex-col items-end">
        <div className="flex gap-[20px] mb-[20px] mx-[20px] text-[18px]">
          <button
            onClick={() => istableHandler(true)}
            className={`shadow-card  w-[40px] h-[40px] dark:shadow-darkCard cursor-pointer duration-100 rounded-[50%] ${
              istable ? "bg-blue-400" : null
            }`}
          >
            <i className="fa-solid fa-table"></i>
          </button>
          <button
            onClick={() => istableHandler(false)}
            className={`shadow-card  w-[40px] h-[40px] dark:shadow-darkCard cursor-pointer duration-100 rounded-[50%] ${
              !istable ? "bg-blue-400" : null
            }`}
          >
            <i className="fa-regular fa-credit-card"></i>
          </button>
        </div>
        {istable ? (
          <DataTable
            List={list}
            handlestatusedit={handlestatusedit}
            handleDelete={handleDelete}
            handleprioredit={handleprioredit}
          />
        ) : (
          <DataCard
            List={list}
            handlestatusedit={handlestatusedit}
            handleDelete={handleDelete}
            handleprioredit={handleprioredit}
          />
        )}
      </div>
    </div>
  );
};

export default List;
