import React, { useEffect, useState } from 'react'
import DashBoardLayout from '../../components/layouts/DashBoardLayout'
import IncomeOverview from '../../components/Income/IncomeOverview';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import Modal from '../../components/Modal';
import AddIncomeForm from '../../components/Income/AddIncomeForm';
import toast from 'react-hot-toast';
import IncomeList from '../../components/Income/IncomeList';
import DeleteAlert from '../../components/DeleteAlert';
import { useUserAuth } from '../../hooks/useUserAuth'

const Income = () => {
  useUserAuth();

  const [incomeData, setIncomeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setopenDeleteAlert] = useState({
    show: false,
    data: null,
  });
  const [OpenAddIncomeModal, setOpenAddIncomeModal] = useState(false);

  // Get All Income Details
  const fetchIncomeDetails = async () => {
      if(loading) return;

      setLoading(true);

      try {
        const response = await axiosInstance.get(`${API_PATHS.INCOME.GET_ALL_INCOME}`);
        if(response.data){
          setIncomeData(response.data);
        }
      } catch (error) {
          console.log("Something went wrong. Please try again.", error);
      } finally{
          setLoading(false);
      }
  };

  // Handle Add Income
  const handleAddIncome = async (income) => {
    const { source, amount, date, icon} = income;

    // Validation Check
    if(!source.trim()){
      toast.error("Source is required");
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
      await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME,{
        source,
        amount,
        date,
        icon,
      });
      setOpenAddIncomeModal(false);
      toast.success("Income successfully added");
      fetchIncomeDetails();
    } catch (error) {
      console.error(
        "Error adding Income",
        error.response?.data?.message || error.message
      );
    }
  };

  // Delete Income
  const deleteIncome = async (id) => {
      try {
        await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
        setopenDeleteAlert({ show: false, data: null});
        toast.success("Income details delete successfully");
        fetchIncomeDetails();
      } catch (error) {
          console.error(
            "Error deleting income",
            error.message?.data?.message || error.message
          );
      }
  };

  // Handle download income details
  const handleDownloadIncomeDetails = async () => {
    
  };

  useEffect(() => {
    fetchIncomeDetails();
    return () => {};
  }, []);

  return (
    <DashBoardLayout activeMenu="Income">
        <div className='my-5 mx-auto'>
          <div className='grid grid-cols-1 gap-6'>
            <div className=''>
              <IncomeOverview
                transactions={incomeData}
                onAddIncome={()=>setOpenAddIncomeModal(true)}
              />
            </div>
            <IncomeList 
                transactions={incomeData}
                onDelete={(id) => {
                  setopenDeleteAlert({show: true, data: id});
                }}
                onDownload={handleDownloadIncomeDetails}
            />

          </div>
          <Modal
              isOpen={OpenAddIncomeModal}
              onClose={() => setOpenAddIncomeModal(false)}
              title="Add Income"
          >
            <AddIncomeForm onAddIncome={handleAddIncome}/>
            
          </Modal>

          <Modal 
              isOpen={openDeleteAlert.show}
              onClose={() => setopenDeleteAlert({ show: false, data: null})}
              title="Delete Income"
            >
              <DeleteAlert
                  content= "Are you sure you want to delete this income detail?"
                  onDelete={() => deleteIncome(openDeleteAlert.data)}
              />

            </Modal>
        </div>
    </DashBoardLayout>
  )
}

export default Income
