import {products} from "../data/products";
import {sales} from "../data/sales";
import "../pages/Dashboard.css";

const Dashboard = () => {
    return(
        <>
        <div className="main-text">
            <h1>Добро пожаловать!</h1>
            <p>Ваш обзор бизнеса на сегодня</p>
        </div>
        
        <div className="main-widgets">
            <div className="stock-balance">
                <h2>Остаток на складе</h2>
                {products.map(product => (
                    <div key={product.id}>
                        <p>{product.quantity} Товаров "{product.name}" на складе</p>
                    </div>
                ))}
            </div>

            <div className="sales-volume">
                <h2>Количество продаж</h2>
                {sales.map(sale => (
                    <div key={sale.id}>
                        <p>+{sale.sum}kzt "{sale.name}"</p>
                    </div>
                ))}
            </div>

            <div className="total-sales">
                <h2>Общая сумма продаж</h2>
                <p>+{sales.reduce((total, sale) => total + sale.sum, 0)} kzt</p>
            </div>
        </div>

        <div className="statistics-table">
            <table>
                <thead>
                    <tr>
                        <th>Товар</th>
                        <th>Продажи</th>
                        <th>Дата</th>
                    </tr>
                </thead>
                <tbody>
                    {sales.map(sale =>(
                        <tr key={sale.id}>
                            <td>{sale.name}</td>
                            <td>{sale.sum}</td>
                            <td>{sale.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    )
}

export default Dashboard;