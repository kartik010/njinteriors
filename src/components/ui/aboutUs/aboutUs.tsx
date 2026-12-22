'use client'
import React from 'react'
import './styles.css';
import sideImage1 from '@/components/images/side1.webp';
import sideImage2 from '@/components/images/side2.webp';
import mobileimg from '@/components/images/about.webp';
import mobileimg2 from '@/components/images/aboutus.webp';
import Image from 'next/image';
import {motion} from 'framer-motion';
const AboutUs = () => {
  const fadeIn = (direction: string, delay: number) => (
    {
        hidden: {
            y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
            x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
        },
        show: {
            y: 0,
            x: 0,
            opacity: 1,
            transition: {
                type: 'tween',
                duration: 1.2,
                delay: delay,
                ease: [0.25, 0.25, 0.25, 0.75]
            }
        }
    }
  )
  return (
    <div className='section'>
      <h2 className='text-2xl mb-16 '>About Us </h2>
      <div className='sectionInside'>
      <motion.p
       variants={fadeIn("left",0.2)}
       initial="hidden"
       whileInView={"show"}
      className='section-aboutus font-serif italic  xl:text-5xl font-medium tracking-wide mb-8 lg:text-3xl'>Your home, your reflection. With two decades of experience in interior design, we create exceptional spaces just for you.</motion.p>
      
      <motion.div
       variants={fadeIn("right",0.2)}
       initial="hidden"
       whileInView={"show"}
      className='images'><Image src={sideImage1} alt='Living room'/><Image src={sideImage2} alt='side image'/></motion.div>
      <motion.div
       variants={fadeIn("right",0.2)}
       initial="hidden"
       whileInView={"show"}
      className='mobileimg'><Image src={mobileimg} alt='side image'/></motion.div>
      
      </div>
    </div>
  )
}

export default AboutUs; 
