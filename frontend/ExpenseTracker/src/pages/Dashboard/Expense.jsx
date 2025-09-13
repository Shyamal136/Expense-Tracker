import React, { useEffect, useState } from 'react'
import { useUserAuth } from '../../hooks/useUserAuth';
import DashBoardLayout from '../../components/layouts/DashBoardLayout';
import { API_PATHS } from '../../utils/apiPaths';
import toast from 'react-hot-toast';
import axiosInstance from '../../utils/axiosInstance';
import ExpenseOverview from '../../components/expense/ExpenseOverview';
import Modal from '../../components/Modal';
import AddExpenseForm from '../../components/expense/AddExpenseForm';
import ExpenseList from '../../components/expense/ExpenseList';
import DeleteAlert from '../../components/DeleteAlert';

const Expense = () => {
  useUserAuth();

  const [expenseData, setExpenseData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [openDeleteAlert, setopenDeleteAlert] = useState({
      show: false,
      data: null,
    });
    const [OpenAddExpenseModal, setOpenAddExpenseModal] = useState(false);

    // Get All Expense Details
  const fetchIExpenseDetails = async () => {
      if(loading) return;

      setLoading(true);

      try {
        const response = await axiosInstance.get(`${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`);
        if(response.data){
          setExpenseData(response.data);
        }
      } catch (error) {
          console.log("Something went wrong. Please try again.", error);
      } finally{
        setLoading(false);
      }
  };

  // Handle Add Expense
  const handleAddExpense = async (expense) => {
    const { category, amount, date, icon} = expense;

    // Validation Check
    if(!category.trim()){
      toast.error("Category is required");
      return;
    }

    if(!amount || isNaN(amount) || Number(amount) <= 0){
      toast.error("Amount should be valid number greater than 0");
      return;
    }

    if(!date){
      toast.error("Date is required");
      return;
    }

    try {
      await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE,{
        category,
        amount,
        date,
        icon,
      });
      setOpenAddExpenseModal(false);
      toast.success("Expense successfully added");
      fetchIExpenseDetails();
    } catch (error) {
      console.error(
        "Error adding expense",
        error.response?.data?.message || error.message
      );
    }
  };

  // Delete Expense
  const deleteExpense = async (id) => {
      try {
        await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));
        setopenDeleteAlert({ show: false, data: null});
        toast.success("Expense details delete successfully");
        fetchIExpenseDetails();
      } catch (error) {
          console.error(
            "Error deleting expense",
            error.message?.data?.message || error.message
          );
      }
  };

  // Handle download income details
  const handleDownloadExpenseDetails = async () => {
    
  };

  useEffect(() => {
    fetchIExpenseDetails();
    return () =>{}
  },[]);

  return (
    <DashBoardLayout activeMenu="Expense">
        <div className='my-5 mx-auto'>
            <div>
              <div>
                <ExpenseOverview 
                    transactions={expenseData}
                    onExpenseIncome={() => setOpenAddExpenseModal(true)}
                />
              </div>

                <ExpenseList 
                    transactions={expenseData}
                    onDelete={(id) => {
                      setopenDeleteAlert({ show: true, data: id});
                    }}
                    onDownload={handleDownloadExpenseDetails}
                />
                 

            </div>
            <Modal 
                isOpen={OpenAddExpenseModal}
                onClose={() => setOpenAddExpenseModal(false)}
                title="Add Expense"
            >
              <AddExpenseForm onAddExpense={handleAddExpense} />
            </Modal>

            <Modal 
              isOpen={openDeleteAlert.show}
              onClose={() => setopenDeleteAlert({ show: false, data: null})}
              title="Delete Expense"
            >
              <DeleteAlert
                  content= "Are you sure you want to delete this expense detail?"
                  onDelete={() => deleteExpense(openDeleteAlert.data)}
              />

            </Modal>
        </div>
    </DashBoardLayout>
  )
}

export default Expense
