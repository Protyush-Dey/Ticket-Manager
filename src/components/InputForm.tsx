import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { TypeOfData } from "../App";
import EditDropDown from "./EditDropdown";
import { toast, ToastContainer } from "react-toastify";
import { nanoid } from "nanoid";
interface propType {
  setList: React.Dispatch<React.SetStateAction<TypeOfData[]>>;
  setfullList: React.Dispatch<React.SetStateAction<TypeOfData[]>>;
  formClose: () => void;
  form: boolean;
}
const InputForm = ({ formClose, setList, setfullList, form }: propType) => {
  const [data, setData] = useState<TypeOfData>({
    id: nanoid(8),
    status: "Open",
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    title: "",
    priority: "",
    desc: "",
    "comment": [],
  }); 

  let priority = ["High", "Medium", "Low"];
  const [prior, setprior] = useState<string>("High");
  const handlechange = (
    e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>
  ) => {
    setData((prev: TypeOfData) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(data);
    if (data.title == "" || data.priority == "" || data.desc == "") {
      toast.error("fill the full form");
      return;
    }
    let ticket: string | null = localStorage.getItem("ticket");
    let ticketData: TypeOfData[] = ticket ? JSON.parse(ticket) : [];
    ticketData.push(data);
    localStorage.setItem("ticket", JSON.stringify(ticketData));
    setList(ticketData);
    setfullList(ticketData);
    formClose();
    setprior(data.priority);
    setData({
      id: nanoid(8),
      status: "Open",
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      title: "",
      priority: prior,
      desc: "",
      "comment": [],
    });
    toast.success("Added");
  };
  useEffect(() => {
    setData((prev: TypeOfData) => ({
      ...prev,
      priority: prior,
    }));
  }, [prior]);
  return (
    <div
      className={`w-[100vw] h-[100vh] overflow-y-auto fixed top-0 bg-black/30 z-[40] dark:text-gray-50
  transform transition-all duration-700 ease-in-out
  ${form ? "opacity-100 visible" : "opacity-0 invisible"}`}
    >
      <ToastContainer />
      <div
        className={`flex flex-col gap-2.5 sm:gap-5 md:gap-6 fixed top-[30px] min-h-fit md:left-[calc((100vw-500px)/2)] left-[calc((100vw-95vw)/2)]  p-[20px] items-center w-[95vw] md:w-[500px]  mx-auto rounded-[7px] md:rounded-[15px] shadow-card h-fit bg-white dark:bg-gray-700 ${
          form
            ? "translate-0 opacity-100 visible"
            : "-translate-full opacity-0 invisible"
        } transform transition-all duration-700 ease-in-out`}
      >
        <div className="flex items-center justify-between px-[0px] sm:px-[20px] w-full">
          <h1 className="md:text-4xl sm:text-3xl text-2xl font-medium">
            Add new ticket
          </h1>
          <i
            className="fa-solid fa-xmark text-[18px] cursor-pointer"
            onClick={formClose}
          ></i>
        </div>

        <form
          className="text-base md:text-lg p-[10px] flex flex-col gap-[20px] w-full"
          onSubmit={(e) => submit(e)}
        >
          <div className="flex flex-col gap-[10px]">
            <label htmlFor="title">Title :</label>
            <input
              className=" p-[5px] rounded-[5px]  outline-none shadow-card dark:bg-gray-800 placeholder-black/50 dark:placeholder-white/50"
              type="text"
              name="title"
              value={data.title}
              placeholder="Enter Title"
              onChange={(e) => handlechange(e)}
            />
          </div>
            <div className="flex flex-col gap-[10px] w-full">
              <label htmlFor="priority">Priority :</label>

              <EditDropDown
                element={priority}
                setvalue={setprior}
                initialvalue={prior}
              />
            </div>
          <div className="flex flex-col gap-[10px]">
            <label htmlFor="desc">Description :</label>
            <textarea
              name="desc"
              placeholder="Enter description"
              onChange={(e) => handlechange(e)}
              value={data.desc}
              className=" p-[10px] rounded-[10px] shadow-card dark:bg-gray-800 outline-none resize-none h-[150px] sm:h-[200px] placeholder-black/50 dark:placeholder-white/50"
            ></textarea>
          </div>
          <button className="cursor-pointer p-[5px] px-[15px] mx-auto bg-blue-400 hover:bg-blue-500 rounded-[5px] duration-75  w-fit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default InputForm;











[
  {
    id: "a1b2c3d4",
    status: "Open",
    date: "9/22/2025",
    time: "10:05:23 AM",
    title: "Fix login bug",
    priority: "High",
    desc: "User unable to login with correct password",
    "comment": [{ name: "Dev1", text: "Investigating issue" }]
  },
  {
    id: "e5f6g7h8",
    status: "In Progress",
    date: "9/22/2025",
    time: "11:10:45 AM",
    title: "Add dark mode",
    priority: "Medium",
    desc: "Implement UI dark theme toggle",
    "comment": []
  },
  {
    id: "i9j0k1l2",
    status: "Resolved",
    date: "9/22/2025",
    time: "12:20:10 PM",
    title: "Update dependencies",
    priority: "Low",
    desc: "Upgrade npm packages to latest",
    "comment": [{ name: "QA", text: "Verified and closed" }]
  },
  {
    id: "m3n4o5p6",
    status: "Open",
    date: "9/22/2025",
    time: "1:15:30 PM",
    title: "Database backup issue",
    priority: "High",
    desc: "Scheduled backup failing",
    "comment": []
  },
  {
    id: "q7r8s9t0",
    status: "Open",
    date: "9/22/2025",
    time: "2:05:55 PM",
    title: "UI alignment bug",
    priority: "Low",
    desc: "Misalignment on dashboard cards",
    "comment": [{ name: "Designer", text: "Working on fix" }]
  },
  {
    id: "u1v2w3x4",
    status: "In Progress",
    date: "9/22/2025",
    time: "2:45:11 PM",
    title: "Add notifications",
    priority: "High",
    desc: "Push notifications for new messages",
    "comment": []
  },
  {
    id: "y5z6a7b8",
    status: "Resolved",
    date: "9/22/2025",
    time: "3:20:33 PM",
    title: "Improve search speed",
    priority: "Medium",
    desc: "Optimize DB queries",
    "comment": [{ name: "DBAdmin", text: "Indexed tables" }]
  },
  {
    id: "c9d0e1f2",
    status: "Open",
    date: "9/22/2025",
    time: "4:10:20 PM",
    title: "Bug in profile edit",
    priority: "Medium",
    desc: "Profile picture not saving",
    "comment": []
  },
  {
    id: "g3h4i5j6",
    status: "In Progress",
    date: "9/22/2025",
    time: "4:40:14 PM",
    title: "Integrate payment gateway",
    priority: "High",
    desc: "Stripe integration",
    "comment": [{ name: "PM", text: "Critical for launch" }]
  },
  {
    id: "k7l8m9n0",
    status: "Resolved",
    date: "9/22/2025",
    time: "5:05:59 PM",
    title: "Fix logout redirect",
    priority: "Low",
    desc: "Redirecting to 404 page",
    "comment": []
  },
  {
    id: "o1p2q3r4",
    status: "Open",
    date: "9/22/2025",
    time: "5:35:45 PM",
    title: "Analytics not loading",
    priority: "High",
    desc: "Charts failing to render",
    "comment": [{ name: "DevOps", text: "Checking API" }]
  },
  {
    id: "s5t6u7v8",
    status: "In Progress",
    date: "9/22/2025",
    time: "6:15:12 PM",
    title: "Email verification",
    priority: "Medium",
    desc: "Sendgrid setup",
    "comment": []
  },
  {
    id: "w9x0y1z2",
    status: "Resolved",
    date: "9/22/2025",
    time: "6:55:30 PM",
    title: "Footer links broken",
    priority: "Low",
    desc: "Privacy policy link not working",
    "comment": []
  },
  {
    id: "a3b4c5d6",
    status: "Open",
    date: "9/22/2025",
    time: "7:25:44 PM",
    title: "Session timeout issue",
    priority: "High",
    desc: "Users logged out too quickly",
    "comment": [{ name: "Tester", text: "Reproducible on Chrome" }]
  },
  {
    id: "e7f8g9h0",
    status: "In Progress",
    date: "9/22/2025",
    time: "7:50:10 PM",
    title: "Mobile responsive design",
    priority: "Medium",
    desc: "Fix navbar on mobile view",
    "comment": []
  },
  {
    id: "i1j2k3l4",
    status: "Resolved",
    date: "9/22/2025",
    time: "8:15:23 PM",
    title: "Crash on settings page",
    priority: "High",
    desc: "App crashing on save",
    "comment": [{ name: "Lead Dev", text: "Patched in v1.0.3" }]
  },
  {
    id: "m5n6o7p8",
    status: "Open",
    date: "9/22/2025",
    time: "8:45:35 PM",
    title: "Slow API response",
    priority: "High",
    desc: "API taking 5s+ to load",
    "comment": []
  },
  {
    id: "q9r0s1t2",
    status: "In Progress",
    date: "9/22/2025",
    time: "9:05:20 PM",
    title: "User roles feature",
    priority: "High",
    desc: "Add admin, editor roles",
    "comment": []
  },
  {
    id: "u3v4w5x6",
    status: "Open",
    date: "9/22/2025",
    time: "9:30:50 PM",
    title: "Form validation error",
    priority: "Medium",
    desc: "Phone number validation wrong",
    "comment": []
  },
  {
    "id": "y7z8a9b0",
    "status": "Resolved",
    "date": "9/22/2025",
    "time": "10:00:00 PM",
    "title": "Logo not loading",
    "priority": "Low",
    "desc": "Broken image path on homepage",
    "comment": [{ name: "Designer", text: "Updated assets" }]
  }
]