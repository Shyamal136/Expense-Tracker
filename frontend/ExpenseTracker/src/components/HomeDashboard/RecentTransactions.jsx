import React, { useState } from 'react'
import { LuArrowRight } from 'react-icons/lu';
import TransactionInfoCard from '../Cards/TransactionInfoCard';
import moment from 'moment';

const RecentTransactions = ({transactions, onSeeMore}) => {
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
        if(value === "default"){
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
            <h5 className='text-lg'>Recent Transactions</h5>
            {/* new thing */}
            <div className='flex items-center justify-between w-79'>
                <select className='card-btn' onChange={handleSortChange} defaultValue="">
                    <option value="" disabled>
                        Sort By...
                    </option>
                <option value="default">Default</option>
                <option value="amount-asc">Amount (Low → High)</option>
                <option value="amount-desc">Amount (High → Low)</option>
                <option value="date-asc">Date (old → new)</option>
                    
                </select>
                <button className='card-btn' onClick={onSeeMore}>
                    See All <LuArrowRight className='text-base' />
                </button>
            </div>
            {/* new things end here */}
            {/* <button className='card-btn' onClick={onSeeMore}>
                    See All <LuArrowRight className='text-base' />
                </button> */}
        </div>

        <div className='mt-6'>
            {(data ? data : transactions)?.slice(0,5)?.map((item)=>(
                <TransactionInfoCard
                    key={item._id || item.id}
                    title={item.type == 'expense' ? item.category : item.source}
                    icon={item.icon}
                    date={moment(item.date).format("DD MM YYYY")}
                    amount={item.amount}
                    type={item.type}
                    hideDeleteBtn
                />
            ))}
        </div>
    </div>
  )
}

export default RecentTransactions
