import React from 'react'
import { LuTrash2 } from 'react-icons/lu'
import moment from 'moment'

const TableComponents = ({ data, transactions, onDelete }) => {
  return (
    // {/* Table */}
      <div className="overflow-x-auto rounded-xl shadow-md border border-gray-200">
      <table className="min-w-full bg-white rounded-xl overflow-hidden">
        {/* Table Head */}
        <thead className="bg-gradient-to-r from-gray-100 to-gray-200 sticky top-0 z-10">
          <tr>
            <th className="px-6 py-3 text-left text-gray-700 font-semibold tracking-wide">Category</th>
            <th className="px-6 py-3 text-left text-gray-700 font-semibold tracking-wide">Date</th>
            <th className="px-6 py-3 text-left text-gray-700 font-semibold tracking-wide">Amount</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {(data ? data : transactions)?.map((expense, idx) => (
            <tr
              key={expense._id}
              tabIndex={0}
              className={`group text-sm transition-all duration-300 ease-in-out transform 
                ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} 
                hover:bg-blue-50 hover:scale-[1.01] hover:shadow-sm focus:bg-blue-50`}
            >
              {/* Category with icon */}
              <td className="px-6 py-4 flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center text-xl text-gray-700 bg-gray-200 rounded-full shadow-inner transition-transform group-hover:scale-110">
                  <img
                    src={expense.icon}
                    alt={expense.title}
                    className="w-6 h-6"
                  />
                </div>
                <span className="font-medium">{expense.category}</span>
              </td>

              {/* Date */}
              <td className="px-6 py-4 text-gray-600">
                {moment(expense.date).format('Do MMM YYYY')}
              </td>

              {/* Amount + Delete */}
              <td className="px-6 py-4 font-semibold text-red-600 relative">
                - ${expense.amount}
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 
                             flex items-center justify-center
                             text-red-500 hover:text-white hover:bg-red-500 
                             p-2 rounded-full opacity-0 
                             group-hover:opacity-100 group-hover:translate-x-0 
                             translate-x-2 transition-all duration-300 ease-in-out shadow cursor-pointer"
                  onClick={() => onDelete(expense._id)}
                  title="Delete"
                >
                  <LuTrash2 className="text-lg" />
                </button>
              </td>
            </tr>
          ))}

          {/* Empty State */}
          {transactions?.length === 0 && (
            <tr>
              <td
                colSpan="3"
                className="px-6 py-10 text-center text-gray-500 font-medium animate-pulse"
              >
                No expenses found 💸
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default TableComponents
