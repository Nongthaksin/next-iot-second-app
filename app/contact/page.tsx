import React from 'react'
import {Itim} from 'next/font/google'
 
const itim = Itim({
  subsets: ['latin'],
  weight: ['400'],
});
 
export default function page() {
  return (
    <>
    <div>
        <h1 className='text-center text-3xl mt-10'>
            สวัสดี Contact
        </h1>
        <h1 className={`text-center text-3xl mt-10 ${itim.className}`}>
            ยินดีต้อนรับสู่หน้าข้อมูลการติดต่อเรา
        </h1>
        <hr className='my-5' />
        <p className='text-center'>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minus fugiat soluta sint tempore, ut odit nam porro fuga facere incidunt. Sint omnis blanditiis enim, saepe possimus excepturi voluptatem consequatur dolor ratione facilis error quas dicta dolorum quis, placeat impedit necessitatibus accusamus est cupiditate eum ipsam laboriosam, architecto velit! Ea, fugiat.
        </p>
    </div>
    </>
  )
}