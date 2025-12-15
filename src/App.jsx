import Home from './Components/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import History from './Components/Card/History'
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {

  const [allData, setAllData] = useState(() => {
    return JSON.parse(localStorage.getItem("allData")) || [];
  });

  const [balance, setBalance] = useState(() => {
    return Number(localStorage.getItem("balance")) || 0;
  });

  const [income, setIncome] = useState(() => {
    return Number(localStorage.getItem("income")) || 0;
  });

  const [expense, setExpense] = useState(() => {
    return Number(localStorage.getItem("expense")) || 0;
  });


  useEffect(() => {
    localStorage.setItem("allData", JSON.stringify(allData));
  }, [allData]);

  useEffect(() => {
    localStorage.setItem("balance", balance);
  }, [balance]);

  useEffect(() => {
    localStorage.setItem("income", income);
  }, [income]);

  useEffect(() => {
    localStorage.setItem("expense", expense);
  }, [expense]);

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home allData={allData}
            setAllData={setAllData}
            balance={balance}
            setBalance={setBalance}
            income={income}
            setIncome={setIncome}
            expense={expense}
            setExpense={setExpense}
          />} />
          <Route path="/history" element={<History allData={allData}
            setAllData={setAllData}
            setIncome={setIncome}
            setExpense={setExpense}
            setBalance={setBalance} />} />

        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
