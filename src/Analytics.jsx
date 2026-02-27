import {TransactionContext, Categories} from './TransactionContext';
import { useContext } from "react";
import { PieChart, Pie,Legend,  Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid  } from 'recharts';
import { LineChart, Line } from 'recharts';
import './Analytics.css';

function Analytics(){

const { transaction } = useContext(TransactionContext);
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];


// for pie chart
const chartData = Categories.map((cat, index) => {
    const total = transaction
        .filter(t => t.category === cat && t.type === 'Expense')
        .reduce((acc, curr) => acc + curr.amount, 0);

    return { name: cat, value: total, fill: COLORS[index % COLORS.length] };
        }).filter(item => item.value > 0);

//for line chart

const trendData = transaction
    .filter(t => t.type === 'Expense')
    .reduce((acc, curr) => {
        // Find if this date already exists in our accumulator
        const existingDate = acc.find(item => item.date === curr.date);
        if (existingDate) {
            existingDate.amount += curr.amount;
        } else {
            acc.push({ date: curr.date, amount: curr.amount });
        }
        return acc;
    }, [])
    .sort((a, b) => new Date(a.date) - new Date(b.date));

// for Bar chart

const { totalIncome, totalExpense } = useContext(TransactionContext);

const comparisonData = [
  {
    name: 'Cash Flow',
    Income: totalIncome,
    Expenses: totalExpense,
  }
];

return(
    <div className="analytics-container">
        {/* Card 1: Pie Chart */}
        <div className="chart-card">
            <h3>Expense Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={chartData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%" cy="50%"
                            outerRadius={80}
                            label
                        >
                        </Pie>
                        <Tooltip />
                        <Legend layout="vertical" align="right" verticalAlign="middle" />
                </PieChart>
            </ResponsiveContainer>
        </div>

        {/* Card 2: Bar Chart (Maybe Income vs Expense) */}
        <div className="chart-card">
            <h3>Income vs Expense</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#444" />
                    <XAxis dataKey="name" stroke="#bbb" />
                    <YAxis stroke="#bbb" />
                    <Tooltip 
                        cursor={{fill: 'transparent'}}
                        contentStyle={{ backgroundColor: '#1e1e1e', border: 'none', borderRadius: '8px' }}
                    />
                    <Legend />
                    {/* The Bars */}
                    <Bar dataKey="Income" fill="#4caf50" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Expenses" fill="#f44336" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>

        {/* Card 3: Line Chart (Spanning across the bottom) */}
        <div className="chart-card full-width">
            <h3>Spending Timeline</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart width={500} height={300} data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="date" stroke="#bbb" />
                    <YAxis stroke="#bbb" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e1e1e', border: 'none' }} />
                    <Line type="monotone" dataKey="amount" stroke="#f44336" strokeWidth={3} dot={{ r: 6 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
</div>
)       

}

export default Analytics