import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getErrorMessage } from '../api/client'
import { formatCurrency, formatDate } from '../utils/formatting'
import * as orderService from '../services/orderService'
export function OrdersPage() { const [orders, setOrders] = useState([]), [loading, setLoading] = useState(true), [error, setError] = useState(''); useEffect(() => { void orderService.getOrders().then(setOrders).catch(reason => setError(getErrorMessage(reason))).finally(() => setLoading(false)) }, []); return <section><h1>Order History</h1>{loading ? <p className="state">Loading orders...</p> : error ? <p className="notice error-box">{error}</p> : orders.length === 0 ? <p className="state">No orders found.</p> : <div className="order-list">{orders.map(order => <article className="order-row" key={order.id}><div><h2>Order #{order.id}</h2><p>{formatDate(order.order_date)}</p></div><p>{formatCurrency(order.total_amount)}</p><p>{order.payment_method}</p><p>{order.payment_status}</p><Link className="secondary-button" to={`/orders/${order.id}`}>View Details</Link></article>)}</div>}</section> }
