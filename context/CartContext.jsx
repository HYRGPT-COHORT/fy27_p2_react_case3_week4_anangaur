import { createContext, useCallback, useContext, useEffect, useReducer } from 'react'
import { getErrorMessage } from '../api/client'
import * as cartService from '../services/cartService'
import { useAuth } from './AuthContext'

const CartContext = createContext(undefined)
const initialState = { items: [], totalAmount: 0, loading: false, error: null }
const reducer = (state, action) => {
  if (action.type === 'load') return { items: action.value.items, totalAmount: action.value.total_amount, loading: false, error: null }
  if (action.type === 'busy') return { ...state, loading: action.value }
  if (action.type === 'error') return { ...state, loading: false, error: action.value }
  if (action.type === 'clear') return initialState
  return state
}

export function CartProvider({ children }) {
  const { authenticated } = useAuth()
  const [state, dispatch] = useReducer(reducer, initialState)
  const refresh = useCallback(async () => {
    if (!authenticated) { dispatch({ type: 'clear' }); return }
    dispatch({ type: 'busy', value: true })
    try { dispatch({ type: 'load', value: await cartService.getCartSummary() }) }
    catch (error) { dispatch({ type: 'error', value: getErrorMessage(error) }) }
  }, [authenticated])
  useEffect(() => { void refresh() }, [refresh])
  const validate = (quantity, max) => {
    if (!Number.isInteger(quantity) || quantity < 1) throw new Error('Quantity must be a positive integer.')
    if (max !== undefined && quantity > max) throw new Error('Quantity exceeds available stock.')
  }
  const request = async (operation) => {
    try { await operation(); await refresh() }
    catch (error) { const message = getErrorMessage(error); dispatch({ type: 'error', value: message }); throw new Error(message) }
  }
  return <CartContext.Provider value={{ ...state, itemCount: state.items.reduce((sum, item) => sum + item.quantity, 0), refresh, add: async (id, quantity, max) => { validate(quantity, max); await request(() => cartService.addCartItem(id, quantity)) }, update: async (id, quantity, max) => { validate(quantity, max); await request(() => cartService.updateCartItem(id, quantity)) }, remove: async (id) => request(() => cartService.removeCartItem(id)) }}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const value = useContext(CartContext)
  if (!value) throw new Error('Cart context missing')
  return value
}
