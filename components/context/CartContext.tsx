'use client'
import { CartResponse } from "@/interfaces";
import { useSession } from "next-auth/react";
import { createContext, ReactNode, useEffect, useState, useCallback } from "react";

export const CartContext = createContext<{
  cartData: CartResponse | null,
  setCartData: (value: CartResponse | null) => void,
  isLoading: boolean,
  setIsLoading: (value: boolean) => void,
  getCart: (token?: string) => void,
}>({
  cartData: null,
  setCartData: () => { },
  isLoading: false,
  setIsLoading: () => { },
  getCart: () => { },
}
)
export default function CartContextProvider({ children }: { children: ReactNode }) {
  const [cartData, setCartData] = useState<CartResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { data: session, status } = useSession()

  const getCart = useCallback(async (customToken?: string) => {
    const token = customToken || (session as any)?.token;
    if (!token) return;

    setIsLoading(true)
    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart', {
        headers: {
          token: token,
        }
      })
      if (response.ok) {
        const data: CartResponse = await response.json()
        setCartData(data)
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error)
    } finally {
      setIsLoading(false)
    }
  }, [session])

  useEffect(() => {
    if (status === 'authenticated') {
      getCart()
    } else if (status === 'unauthenticated') {
      setCartData(null)
    }
  }, [status, getCart])
  return <CartContext.Provider value={{ cartData, setCartData, isLoading, setIsLoading, getCart }}>
    {children}
  </CartContext.Provider>
}