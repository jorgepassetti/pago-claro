import Image from 'next/image';
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import getScrollAnimation from '../utils/getScrollAnimation';
import ScrollAnimationWrapper from './Layout/ScrollAnimationWrapper';

const features = [
  'Recordatorios automáticos por WhatsApp: Sin perseguir pagos.',
  'Los padres suben comprobantes con un solo clic.',
  'Panel en tiempo real: Sabés quién está al día y quién no.',
  'Cobros sin fricción: Tarjeta, transferencia o efectivo (Oxxo, Pago Fácil, etc.).',
  'Estadísticas de ingresos: Ingresos mensuales, morosidad y tendencias.',
];

const Feature = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className='max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto'
      id='feature'
    >
      <div className='grid grid-flow-row sm:grid-flow-col grid-cols-1 sm:grid-cols-2 gap-8 py-8 my-12'>
        <ScrollAnimationWrapper>
          <motion.div
            className='flex flex-col justify-center w-full lg:w-9/12'
            variants={scrollAnimation}
          >
            <h3 className='text-3xl lg:text-4xl font-medium leading-relaxed text-black-600'>
              Automatizá tus cobros recurrentes y enfocate en lo que importa
            </h3>
            <p className='my-2 text-black-500 mb-8'>
              Ideal para academias, jardines, alquileres y más — sin código, sin
              estrés.
            </p>
            <ul className='text-black-500 self-start list-inside ml-8'>
              {features.map((feature, index) => (
                <motion.li
                  className='relative circle-check custom-list pb-3'
                  custom={{ duration: 2 + index }}
                  variants={scrollAnimation}
                  key={feature}
                  whileHover={{
                    scale: 1.03,
                    transition: {
                      duration: 0.2,
                    },
                  }}
                >
                  {feature}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </ScrollAnimationWrapper>
        <ScrollAnimationWrapper className='flex w-full justify-center'>
          <motion.div
            className='h-full w-full max-w-lg p-4'
            variants={scrollAnimation}
          >
            <Image
              src='/assets/features1.jpg' // ← asegúrate de tener esta imagen
              alt='PagoClaro: Gestión de pagos para academias'
              layout='responsive'
              quality={100}
              height={485}
              width={508}
              className='rounded-xl shadow-md'
            />
          </motion.div>
        </ScrollAnimationWrapper>
      </div>
    </div>
  );
};

export default Feature;
