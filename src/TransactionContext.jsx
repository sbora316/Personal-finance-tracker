
import { createContext, useState , useEffect} from "react";

export const Categories = ['Food', 'Rent', 'Grocery', 'Health', 'Shopping', 'Entertainment', 'Travel', 'Salary', 'Other']; 

export const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
    const [transaction, setTransaction] = useState(()=>{
        const saved = localStorage.getItem("my_transactions");
        return saved ? JSON.parse(saved) : []});

    useEffect(() => {
    localStorage.setItem("my_transactions", JSON.stringify(transaction));
    }, [transaction]);  
    
    const totalIncome = transaction.filter(t=>t.type==='Income')
                    .reduce((acc, curr)=>acc+curr.amount, 0);

    const totalExpense = transaction.filter(t=>t.type==='Expense')
                    .reduce((acc, curr)=>acc+curr.amount, 0);

    const balance = totalIncome - totalExpense;

    return (
        <TransactionContext.Provider value={{ transaction, setTransaction, totalIncome, totalExpense,  balance}}>
            {children}
        </TransactionContext.Provider>
    );
};