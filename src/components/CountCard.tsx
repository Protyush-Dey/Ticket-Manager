type propType = { countvalue: { cardTitle: string; count: number } };
const CountCard = ({ countvalue }: propType) => {
  return (
    <div className=" w-[90%] shadow-card p-[10px] rounded-[10px] flex flex-col gap-[10px] h-fit m-[10px] cursor-pointer hover:scale-110 ease-in-out duration-100 dark:bg-gray-900">
      <h2 className="text-[20px] overflow-hidden ">{countvalue.cardTitle}</h2>
      <p>count: {countvalue.count}</p>
    </div>
  );
};

export default CountCard;
