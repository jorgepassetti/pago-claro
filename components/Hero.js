import React, { useMemo } from 'react';
import Image from 'next/image';
import ButtonPrimary from './misc/ButtonPrimary';
import { motion } from 'framer-motion';
import getScrollAnimation from '../utils/getScrollAnimation';
import ScrollAnimationWrapper from './Layout/ScrollAnimationWrapper';
import { openWhatsApp } from '../utils/navigateToWhatsap';

const Hero = ({
  listUser = [
    {
      name: 'Negocios activos',
      number: '120',
      icon: '/assets/Icon/heroicons_sm-user.svg',
      alt: 'Negocios usando PagoClaro',
    },
    {
      name: 'Pagos procesados',
      number: '3.200',
      icon: '/assets/Icon/gridicons_location.svg',
      alt: 'Pagos gestionados',
    },
    {
      name: 'Recordatorios enviados',
      number: '8.500',
      icon: '/assets/Icon/bx_bxs-server.svg',
      alt: 'Notificaciones automáticas',
    },
  ],
}) => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div className='max-w-screen-xl mt-24 px-8 xl:px-16 mx-auto' id='about'>
      <ScrollAnimationWrapper>
        <motion.div
          className='grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-8 py-6 sm:py-16'
          variants={scrollAnimation}
        >
          <div className='flex flex-col justify-center items-start row-start-2 sm:row-start-1'>
            <h1 className='text-3xl lg:text-4xl xl:text-5xl font-medium text-black-600 leading-normal'>
              Olvídate de perseguir pagos.
              <br />
            </h1>
            <h1 className='text-3xl lg:text-4xl xl:text-5xl font-medium text-black-600 leading-normal mt-3'>
              <strong className='text-orange-500'>
                Cobrá con
                <span className='font-bold text-black-600'>
                  {' '}
                  Pago<span className='text-orange-500'>Claro</span>
                </span>
              </strong>
            </h1>
            <p className='text-black-500 mt-4 mb-6'>
              Automatizá recordatorios por WhatsApp, recibí comprobantes y
              controlá quién está al día —{' '}
              <strong>solo pagás el 1% por pago recibido</strong>.
            </p>
            <ButtonPrimary
              onClick={() =>
                openWhatsApp(
                  'Hola, quiero probar PagoClaro. ¿Cómo funciona la suscripción?',
                )
              }
            >
              Suscribirme ahora
            </ButtonPrimary>
          </div>
          <div className='flex w-full justify-center'>
            <motion.div
              className='h-full w-full max-w-lg'
              variants={scrollAnimation}
            >
              <Image
                src='/assets/pagoClaro-hero.jpg' // ← asegúrate de tener esta imagen
                alt='PagoClaro: Gestión de pagos para academias y alquileres'
                quality={100}
                width={545}
                height={545}
                className='rounded-xl shadow-lg'
              />
            </motion.div>
          </div>
        </motion.div>
      </ScrollAnimationWrapper>

      {/* Stats section */}
      <div className='relative w-full flex'>
        <ScrollAnimationWrapper className='rounded-lg w-full grid grid-flow-row sm:grid-flow-row grid-cols-1 sm:grid-cols-3 py-9 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-gray-100 bg-white-500 z-10'>
          {listUser.map((stat, index) => (
            <motion.div
              className='flex items-center justify-start sm:justify-center py-4 sm:py-6 w-8/12 px-4 sm:w-auto mx-auto sm:mx-0'
              key={index}
              custom={{ duration: 4 + index }}
              variants={scrollAnimation}
            >
              <div className='flex mx-auto w-40 sm:w-auto'>
                <div className='flex items-center justify-center bg-orange-100 w-12 h-12 mr-6 rounded-full'>
                  <img alt={stat.alt} src={stat.icon} className='h-6 w-6' />
                </div>
                <div className='flex flex-col'>
                  <p className='text-xl text-black-600 font-bold'>
                    {stat.number}+
                  </p>
                  <p className='text-lg text-black-500'>{stat.name}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </ScrollAnimationWrapper>
        <div
          className='absolute bg-orange-500 opacity-5 w-11/12 rounded-lg h-64 sm:h-48 top-0 mt-8 mx-auto left-0 right-0'
          style={{ filter: 'blur(114px)' }}
        ></div>
      </div>
    </div>
  );
};

export default Hero;
