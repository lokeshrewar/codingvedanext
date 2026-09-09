'use client';
import React from 'react'
import { useParams } from 'next/navigation';
import Home from '@/Components/Home';
import Header from '@/Components/Header/Header';
import Footer from '@/Components/Footer/Footer';
const Page = () => {
  const params = useParams();
  return (
    <>
    <Header/>
    <Home/>
    <Footer/>
    </>
  )
}

export default Page