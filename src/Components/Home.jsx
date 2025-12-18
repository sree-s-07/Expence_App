import React from 'react'
import { FaHistory } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Home = ({ allData, setAllData,
    balance, setBalance,
    income, setIncome,
    expense, setExpense,
}
) => {

    const [amount, setAmount] = useState()
    const [category, setCategory] = useState('')
    const [transactionType, setTransactionType] = useState('')
    const [date, setDate] = useState('')


    const handleClick = () => {
        const amountNum = Number(amount);



        if (transactionType === "Debit" && amountNum > balance) {
            alert("Insufficient Balance!");
            const myCard = document.querySelector("#Balance-card")
            if (myCard) {
                myCard.style.backgroundColor = 'red';

                setTimeout(() => {
                    myCard.style.backgroundColor = 'white';
                }, 3000);
            }
            return;
        }


        if (transactionType === "Debit" && amountNum < balance) {
            const myCard = document.querySelector("#Expense-card")
            if (myCard) {
                myCard.style.backgroundColor = 'yellow';

                setTimeout(() => {
                    myCard.style.backgroundColor = 'white';
                }, 3000);
            }

        }


        if (transactionType === "Credit") {
            const myCard = document.querySelector("#Income-card")
            if (myCard) {
                myCard.style.backgroundColor = 'green';

                setTimeout(() => {
                    myCard.style.backgroundColor = 'white';
                }, 3000);
            }

        }







        const data = {
            "Date": date,
            "Amount": amount,
            "Category": category,
            "Transaction Type": transactionType,
        }
        setAllData([...allData, data])

        if (transactionType === "Credit") {
            setIncome(income + amountNum);
            setBalance(balance + amountNum);
        } else if (transactionType === "Debit") {
            setExpense(expense + amountNum);
            setBalance(balance - amountNum);
        }
        setDate("");
        setAmount("");
        setCategory("");
        setTransactionType("");




    }


    return (
        <div className='h-screen w-screen bg-gray-200 flex justify-center items-center ' >
            <div className=' h-screen lg:h-[600px] w-[1250px] bg-white rounded-2xl'>
                <header className=' bg-[rgb(128,89,171)] h-[100px] w-full rounded-t-2xl text-center flex'>
                    <div className="heading p-5">
                        <h1 className=' text-2xl my-3 lg:text-4xl text-white font-bold '>EXPENCE TRACKER</h1>
                    </div>
                    <div className="history ml-auto text-3xl mt-2 p-5 text-white flex gap-3">
                        <Link to='/history'><FaHistory /></Link>

                    </div>
                </header>

                <div className="h-screen content-center items-center lg:h-[50%] w-full flex flex-col md:flex-row gap-4 md:gap-20 justify-center">

                    <div id='Balance-card' className="h-[200px] w-[300px] bg-white shadow-2xl rounded-2xl mt-15 flex  items-center flex-col">
                        <h1 className='text-4xl mt-6 mb-10'>Balance</h1>
                        <h1 className='text-4xl'>{balance}</h1>
                    </div>

                    <div id='Income-card' className="h-[200px] w-[300px] bg-white shadow-2xl rounded-2xl mt-15 flex  items-center flex-col">
                        <h1 className='text-4xl mt-6 mb-10'>Income</h1>
                        <h1 className='text-4xl'>{income}</h1>
                    </div>

                    <div id='Expense-card' className="h-[200px] w-[300px] bg-white shadow-2xl rounded-2xl mt-15 flex  items-center flex-col">
                        <h1 className='text-4xl mt-6 mb-10'>Expense</h1>
                        <h1 className='text-4xl'>{expense}</h1>
                    </div>
                </div>


                <div  className='Transactions text-center my-5   lg:text-left  '>
                    <h1 className='text-4xl ml-7'>Add New Transactions</h1>
                    <input className='border-2 p-3 rounded-[5px] w-[210px] px-4 m-5' type="date" placeholder='Transaction Date' value={date} onChange={(e) => setDate(e.target.value)} />

                    <input className='border-2 p-3 rounded-[5px] w-[210px] px-4 m-5' type="number" placeholder='Amount' value={amount} onChange={(e) => {
                        const Value = e.target.value
                        if (Value >= 0)
                            setAmount(Value)



                    }} />


                    <select className='border-2 p-3 rounded-[5px] w-[210px] px-4 m-5' name="" id="" value={category} required onChange={(e) => setCategory(e.target.value)}>
                        <option value="" selected disabled>Category</option>
                        <option disabled>---------------Debit--------------</option>
                        <option value="Food">Food</option>
                        <option value="Fuel">Fuel</option>
                        <option value="Transport">Transport</option>
                        <option value="Medicine">Medicine</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Bills">Bills</option>
                        <option value="Rent">Rent</option>
                        <option value="Internet">Internet</option>
                        <option value="Mobile Recharge">Mobile Recharge</option>
                        <option value="Dining Out">Dining Out</option>
                        <option value="Miscellaneous">Miscellaneous</option>
                        <option disabled>---------------Credit--------------</option>
                        <option value="Salary">Salary</option>
                        <option value="Bonus">Bonus</option>
                        <option value="Freelance">Freelance</option>
                        <option value="Business Income">Business Income</option>
                        <option value="Interest">Interest</option>
                        <option value="Refund">Refund</option>
                        <option value="Cashback">Cashback</option>
                        <option value="Gift Money">Gift Money</option>
                    </select>

                    <select className='border-2 p-3 rounded-[5px] w-[210px] px-4 m-5' value={transactionType} required onChange={(e) => setTransactionType(e.target.value)}>
                        <option value="" selected disabled>Transaction Type</option>
                        <option value="Debit">Debit</option>
                        <option value="Credit">Credit </option>
                    </select>
                    <button className='bg-[rgb(128,89,171)] border-2 p-3 rounded-[5px] w-[210px] px-4 m-5 cursor-pointer hover:bg-[rgb(113,0,234)]' onClick={handleClick}>Add Transaction</button>
                </div>

            </div>

        </div>
    )
}

export default Home
