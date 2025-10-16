import React, { useMemo } from 'react';
import Image from 'next/image';
import Testimoni from './Testimoni';
import ButtonPrimary from './misc/ButtonPrimary';
import ButtonOutline from './misc/ButtonOutline.';
import { motion } from 'framer-motion';
import getScrollAnimation from '../utils/getScrollAnimation';
import ScrollAnimationWrapper from './Layout/ScrollAnimationWrapper';
import { openWhatsApp } from '../utils/navigateToWhatsap';

const Pricing = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className='bg-gradient-to-b from-white-300 to-white-500 w-full py-14'
      id='pricing'
    >
      <div className='max-w-screen-xl px-6 sm:px-8 lg:px-16 mx-auto flex flex-col w-full text-center justify-center'>
        <div className='flex flex-col w-full'>
          <ScrollAnimationWrapper>
            <motion.h3
              variants={scrollAnimation}
              className='text-2xl sm:text-3xl lg:text-4xl font-medium text-black-600 leading-relaxed'
            >
              Solo pagás cuando cobrás
            </motion.h3>
            <motion.p
              variants={scrollAnimation}
              className='leading-normal w-10/12 sm:w-7/12 lg:w-6/12 mx-auto my-2 text-center'
            >
              <strong>1% de comisión</strong> por cada pago recibido.
              <br />
              Sin costo fijo. Sin sorpresas. Cancelá cuando quieras.
            </motion.p>
          </ScrollAnimationWrapper>

          <div className='grid grid-flow-row sm:grid-flow-col grid-cols-1 sm:grid-cols-1 gap-4 lg:gap-12 py-8 lg:py-12 px-6 sm:px-0 lg:px-6'>
            <ScrollAnimationWrapper className='flex justify-center'>
              <motion.div
                variants={scrollAnimation}
                className='flex flex-col justify-center items-center border-2 border-orange-500 rounded-xl py-4 px-6 lg:px-12 xl:px-20 bg-orange-50'
                whileHover={{
                  scale: 1.03,
                  transition: {
                    duration: 0.2,
                  },
                }}
              >
                <div className='p-4 lg:p-0 mt-6 lg:mt-12'>
                  <Image
                    src='/assets/quality.png' // ← ícono de dinero, WhatsApp o check
                    width={120}
                    height={120}
                    alt='Plan PagoClaro'
                  />
                </div>
                <p className='text-lg text-black-600 font-medium capitalize my-4 sm:my-6'>
                  Plan PagoClaro
                </p>
                <ul className='flex flex-col list-inside pl-6 xl:pl-0 items-start justify-start text-left text-black-500 flex-grow'>
                  <li className='relative check custom-list my-2'>
                    Recordatorios automáticos por WhatsApp
                  </li>
                  <li className='relative check custom-list my-2'>
                    Los clientes suben comprobantes con un clic
                  </li>
                  <li className='relative check custom-list my-2'>
                    Panel en tiempo real: quién pagó y quién no
                  </li>
                  <li className='relative check custom-list my-2'>
                    Reportes de ingresos y morosidad
                  </li>
                </ul>
                <div className='flex flex-col w-full justify-center mb-8 flex-none mt-8'>
                  <p className='text-2xl text-black-600 text-center mb-2'>
                    <span className='text-orange-600 font-bold'>1%</span> por
                    pago recibido
                  </p>
                  <p className='text-sm text-black-500 mb-4'>
                    Ej: si cobrás $1.000, pagás $10.
                  </p>
                  <ButtonOutline
                    onClick={() =>
                      openWhatsApp(
                        'Hola, quiero probar PagoClaro. ¿Cómo funciona la suscripción?',
                      )
                    }
                  >
                    Suscribirme ahora
                  </ButtonOutline>
                </div>
              </motion.div>
            </ScrollAnimationWrapper>
          </div>
        </div>

        {/* Testimonios */}
        <div className='flex flex-col w-full my-16' id='testimoni'>
          <ScrollAnimationWrapper>
            <motion.h3
              variants={scrollAnimation}
              className='text-2xl sm:text-3xl lg:text-4xl font-medium text-black-600 leading-normal w-9/12 sm:w-7/12 lg:w-5/12 mx-auto'
            >
              Ellos ya automatizan sus cobros
            </motion.h3>
            <motion.p
              variants={scrollAnimation}
              className='leading-normal mx-auto mb-2 mt-4 w-10/12 sm:w-7/12 lg:w-6/12'
            >
              Academias, jardines y dueños de departamentos confían en PagoClaro
            </motion.p>
          </ScrollAnimationWrapper>
          <ScrollAnimationWrapper className='w-full flex flex-col py-12'>
            <motion.div variants={scrollAnimation}>
              <Testimoni />
            </motion.div>
          </ScrollAnimationWrapper>

          {/* CTA final */}
          <ScrollAnimationWrapper className='relative w-full mt-16'>
            <motion.div variants={scrollAnimation} custom={{ duration: 3 }}>
              <div className='absolute rounded-xl py-8 sm:py-14 px-6 sm:px-12 lg:px-16 w-full flex flex-col sm:flex-row justify-between items-center z-10 bg-white-500'>
                <div className='flex flex-col text-left w-10/12 sm:w-7/12 lg:w-5/12 mb-6 sm:mb-0'>
                  <h5 className='text-black-600 text-xl sm:text-2xl lg:text-3xl leading-relaxed font-medium'>
                    Deja de perseguir pagos. Empezá hoy.
                  </h5>
                  <p>
                    Solo necesitás tu número de WhatsApp y una lista de
                    clientes.
                  </p>
                </div>
                <ButtonPrimary
                  onClick={() =>
                    openWhatsApp(
                      'Hola, quiero probar PagoClaro. ¿Cómo empiezo?',
                    )
                  }
                >
                  Suscribirme ahora
                </ButtonPrimary>
              </div>
              <div
                className='absolute bg-orange-500 opacity-5 w-11/12 rounded-lg h-60 sm:h-56 top-0 mt-8 mx-auto left-0 right-0'
                style={{ filter: 'blur(114px)' }}
              ></div>
            </motion.div>
          </ScrollAnimationWrapper>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
