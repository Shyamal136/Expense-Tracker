import React, { useState } from "react";
import { LuDownload } from "react-icons/lu";
import TransactionInfoCard from "../Cards/TransactionInfoCard";
import {
  LuTrash2,
  LuTrendingDown,
  LuTrendingUp,
  LuUtensils,
} from "react-icons/lu";
import moment from "moment";
import TableComponents from "../table/TableComponents";

const ExpenseList = ({ transactions, onDelete, onDownload }) => {
  // new things
  const [data, setdata] = useState(null);
  // console.log("This is your data: ",data);

  const sortData = (key, direction) => {
    const sortedData = [...transactions].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });
    console.log(sortedData);
    setdata(sortedData);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    if (value === "default") {
      setdata(null);
      return;
    }
    if (value) {
      const [key, direction] = value.split("-");
      sortData(key, direction);
    }
  };
  //new things end

  return (
    <div className='card'>
       <div className='flex items-center justify-between'>
        <h5 className='text-lg'>
                All Expense
        </h5>
        <button className='card-btn' onClick={onDownload}>
                <LuDownload className='text-base' /> Download
        </button>
       </div>
       <div className='grid grid-cols-1 md:grid-cols-2'>
            {transactions?.map((expense) => (
    <TransactionInfoCard
                    key={expense._id}
                    title={expense.category}
                    icon={expense.icon}
                    date={moment(expense.date).format("Do MMM YYYY")}
                    amount={expense.amount}
                    type="expense"
                    onDelete={() => onDelete(expense._id)}
                />
            ))}
       </div>
    </div>

    // <div className="card">
    //   {/* Header */}
    //   <div className="flex items-center justify-between mb-4">
    //     <h5 className="text-lg">All Expense</h5>
    //     {/* new thing */}
    //     <div className="flex items-center justify-between w-89">
    //       <select
    //         className="card-btn"
    //         onChange={handleSortChange}
    //         defaultValue=""
    //       >
    //         <option value="" disabled>
    //           Sort By...
    //         </option>
    //         <option value="default">Default</option>
    //         <option value="amount-asc">Amount (Low → High)</option>
    //         <option value="amount-desc">Amount (High → Low)</option>
    //         <option value="date-asc">Date (old → new)</option>
    //       </select>

    //       <button
    //         className="card-btn flex items-center gap-1"
    //         onClick={onDownload}
    //       >
    //         <LuDownload className="text-base" /> Download
    //       </button>
    //     </div>
    //     {/* new things end here */}
    //   </div>
    //   <TableComponents data={data} transactions={transactions} onDelete={onDelete} />
    // </div>
  );
};

export default ExpenseList;
