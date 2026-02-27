import { TransactionContext, Categories } from './TransactionContext';
import { useState, useContext } from "react";
import './Transactions.css';


function Transactions(){
    const { transaction, setTransaction } = useContext(TransactionContext);    
    const[category, setCategory] = useState('');
    const[type, setType] = useState('Expense');
    const[amount, setAmount] = useState('')
    const[detail, setDetail]= useState('');

    const handleAddTransaction=(e)=> {
        e.preventDefault();
        if (!amount || !category) return alert("Please add amount and category");

        // create new object
        const newTransaction={
            id:Date.now(),
            amount: parseFloat(amount),
            detail: detail,
            category: category,
            type: type,
            date: new Date().toLocaleDateString()
        };

        setTransaction([newTransaction, ...transaction]);
        setAmount('');
        setCategory('');
        setDetail('');

    }

    return(
    <div className='transaction-page'>
        <form className="transaction-form"  onSubmit={handleAddTransaction} >
                <input type="number" value={amount} name="amount" placeholder="Add amount" onChange={(e)=>setAmount(e.target.value)}></input>
                <input type="text" value={detail} name="detail" placeholder="Add transaction detail" onChange={(e)=>setDetail(e.target.value)}></input>
                <select value={category} onChange={(e)=>{setCategory(e.target.value)}}>
                    <option value=''>Select Category</option>
                    {Categories.map((cat)=>{
                        return <option key={cat} value={cat}>{cat}</option>  
                    })}
                </select>
                <button type="button"
                        className={type === 'Income' ? 'active-income' : ''} 
                        onClick={() => setType('Income')}>Income
                </button>
                <button type="button"
                        className={type === 'Expense' ? 'active-expense' : ''} 
                        onClick={() => setType('Expense')}>Expense
                </button>
                <button type="submit">Add</button>
        </form>        

        <div className="transaction-list">
            <h3>History</h3>
                {transaction.length === 0 ? (
                    <p>No transactions yet.</p>
                    ) : (
                        transaction.map((t) => (
                            <div key={t.id} className="transaction-item">
                                <span>{t.detail}</span>
                                <span>{t.category}</span>

                                {/* Visual feedback: Color the amount based on type */}
                                <span className={t.type === 'Income' ? 'money-plus' : 'money-minus'}>
                                    {t.type === 'Income' ? '+' : '-'}${Math.abs(t.amount)}
                                </span>
                            </div>
                        ))
                    )}
        </div>  
    </div>

    )
}

export default Transactions;