import React, { useState } from 'react'
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

const History = ({ 
  allData, 
  setAllData,
  setIncome,
  setExpense,
  setBalance
}) => {

  const [showPopup, setShowPopup] = useState(false);
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const correctPassword = "1234"; // set your password

  const validateAndRun = (action) => {
    if (password === correctPassword) {
      action();                     // run selected action
      setShowPopup(false);          // close popup
      setPassword("");              // clear input
      setErrorMsg("");              // clear error
    } else {
      setErrorMsg("Invalid Password!");
    }
  };

  // Delete only History
  const clearHistory = () => {
    localStorage.removeItem("allData");
    setAllData([]);
    alert("History Deleted!");
  };

  // Reset Home Screen (Income, Expense, Balance → 0)
  const clearHome = () => {
    setIncome(0);
    setExpense(0);
    setBalance(0);
    localStorage.setItem("income", 0);
    localStorage.setItem("expense", 0);
    localStorage.setItem("balance", 0);
    alert("Home values reset!");
  };

  return (
    <>
      <div className=' h-full lg:h-screen w-screen bg-gray-200 flex justify-center items-center'>
        <div className='h-[600px] w-[1250px] bg-white rounded-2xl'>
          
          <header className=' bg-[rgb(128,89,171)] h-[100px] w-full rounded-t-2xl text-center flex'>
            <div className="heading p-5">
              <h1 className=' text-3xl my-3 lg:text-4xl text-white font-bold'>EXPENCE TRACKER</h1>
            </div>
            <div className="  lg:history ml-auto text-3xl p-5 mt-2 text-white">
              <Link to='/'><FaArrowLeft /></Link>
            </div>
          </header>

          <div className="h-[500px] w-full text-center flex flex-col items-center overflow-y-auto">
            <h1 className='text-2xl'>Transaction History</h1>

            <table className='border-2 w-[90%] my-5'>
              <tr className='border-2'>
                <th>Date</th>
                <th>Category</th>
                <th>Transaction Type</th>
                <th>Amount</th>
              </tr>

              {allData.map((row, idx) => (
                <tr key={idx} className="border-2">
                  <td>{row.Date}</td>
                  <td>{row.Category}</td>
                  <td>{row["Transaction Type"]}</td>
                  <td>{row.Amount}</td>
                </tr>
              ))}
            </table>

            <button 
              onClick={() => setShowPopup(true)} 
              className='py-3 px-7 m-5 bg-red-300 rounded-2xl hover:bg-red-500'>
              Clear Options
            </button>
          </div>
        </div>
      </div>

      {/* POPUP */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-8 rounded-2xl shadow-xl w-[320px] text-center">

            <h2 className="text-xl font-bold mb-4">Enter Password</h2>

            <input 
              type="password"
              className="border p-2 w-full rounded mb-3"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {errorMsg && <p className="text-red-500 mb-2">{errorMsg}</p>}

            <div className="flex justify-between mt-4">
              <button 
                className="bg-gray-300 px-4 py-2 rounded"
                onClick={() => { setShowPopup(false); setPassword(""); setErrorMsg(""); }}>
                Cancel
              </button>

              <button 
                className="bg-red-500 text-white px-4 py-2 rounded"
                onClick={() => validateAndRun(clearHistory)}>
                Clear History
              </button>

              <button 
                className="bg-blue-500 text-white px-4 py-2 rounded"
                onClick={() => validateAndRun(clearHome)}>
                Clear Home
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default History;
