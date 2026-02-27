import { useContext } from "react";
import './Home.css';
import { TransactionContext } from './TransactionContext';


function Home(){

const { totalIncome, totalExpense, balance} = useContext(TransactionContext);    

return(
    <div className="transaction-container">
        <div className="summary-container">
            <div className="card balance">
                <h4>Total Balance</h4>
                <p>${balance.toFixed(2)}</p>
            </div>
             <div className="card income">
                <h4>Income</h4>
                <p>+${totalIncome.toFixed(2)}</p>
            </div>
            <div className="card expense">
                <h4>Expenses</h4>
                <p>-${totalExpense.toFixed(2)}</p>
            </div>
        </div>    
    </div>   
)
}

export default Home;