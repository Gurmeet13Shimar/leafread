"use client"
import React from 'react'
import styles from './page.module.css'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

const Page = () => {
  const router = useRouter()

  return (
    <div className={styles.c1}>
      <div className={styles.c11}>
        <img 
          src="https://tse4.mm.bing.net/th/id/OIP.dopcr9Xk83-ncVM6ympzxgHaHa?pid=Api&P=0&h=180" 
          alt="leafread logo"
          className={styles.logo}
          width={200}
          height={200}
        />
        <p className={styles.t1}>take your stories wherever you go</p>
        
        <div className="styles.btnRow">
          <button 
            className={styles.btn1}
            onClick={() => router.push('/signup')}
          >
            Create leafread account
          </button>

          <button 
            className={styles.btn2}
            onClick={() => router.push('/login')}
          >
            Login
          </button>
        </div>
      </div>

      <img
        src="https://tse3.mm.bing.net/th/id/OIP.E7WTzFxv9UKNT86qHF_bwAHaE8?pid=Api&P=0&h=180" 
        alt="leafread bottom logo"
        className={styles.bottomimg}
        // width={3000}
        // height={1000}
      />
      <span>Sign in with your account</span>
    </div>
  )
}

export default Page
