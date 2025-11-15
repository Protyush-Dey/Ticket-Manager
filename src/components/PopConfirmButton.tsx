import { DeleteOutlined } from "@ant-design/icons";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
type PropType = {
  handleAction: () => void;
};
const PopConfirmButton = ({ handleAction }: PropType) => {
  const [popconfirm, setPopconfirm] = useState<boolean>(true);
  const handleNo = () => {
    setPopconfirm(true);
    toast.error("You pressed no");
  };

  const handleYes = () => {
    setPopconfirm(true);
    handleAction();
  };
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        boxRef.current &&
        !boxRef.current.contains(event.target as Node)
      ) {
        setPopconfirm(true);
      }
    }

    if (!popconfirm) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [popconfirm]);
  return (
    <div ref={boxRef} className="relative mx-auto my-[10px]">
      <DeleteOutlined
        onClick={() => setPopconfirm(false)}
        style={{ color: "red", fontSize: "18px" }}
      />
      <div
        className={`${
          popconfirm
            ? "hidden"
            : "block absolute dark:bg-gray-900 z-[50] bg-white w-[150px] p-[5px] -top-[45px] -left-[80px] shadow-card rounded-[5px] "
        } `}
      >
        <p>Are your to delete?</p>
        <div className="flex gap-[50px] my-[10px] justify-center text-white">
          <button
            onClick={handleNo}
            className="cursor-pointer bg-red-500 p-[2px] px-[7px] rounded-[5px]"
          >
            No
          </button>
          <button
            onClick={handleYes}
            className="cursor-pointer bg-blue-500 p-[2px] px-[7px] rounded-[5px]"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopConfirmButton;
