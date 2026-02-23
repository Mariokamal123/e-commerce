import { Loader } from 'lucide-react'
import React from 'react'

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <h1 className='font-bolder text-4xl mb-4'>ShopMart</h1>
      <div className='animate-spin text-primary'><Loader size={48} /></div>
    </div>
  )
}
