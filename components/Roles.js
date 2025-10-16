import Image from 'next/image';
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import getScrollAnimation from '../utils/getScrollAnimation';
import ScrollAnimationWrapper from './Layout/ScrollAnimationWrapper';

const features = [
  'Dueño del negocio: Ve quién pagó, quién no, y envía recordatorios en 1 clic.',
  'Padre / Inquilino: Recibe recordatorios por WhatsApp y sube comprobante al instante.',
  'Contador / Asistente: Acceso a reportes de ingresos y morosidad sin depender de Excel.',
  //'Comercio aliado: Ofrece descuentos a quienes pagan a tiempo y gana nuevos clientes.',
];

const Roles = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className='max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto'
      id='roles'
    >
      <div className='grid grid-flow-row sm:grid-flow-col grid-cols-1 sm:grid-cols-2 gap-8 py-8 my-12'>
        <ScrollAnimationWrapper className='flex w-full justify-center'>
          <motion.div
            className='h-full w-full max-w-lg p-4'
            variants={scrollAnimation}
          >
            <Image
              src='/assets/role.jpeg' // ← asegúrate de tener esta imagen
              alt='PagoClaro: Roles en la gestión de pagos'
              layout='responsive'
              quality={100}
              height={485}
              width={508}
              className='rounded-xl shadow-md'
            />
          </motion.div>
        </ScrollAnimationWrapper>

        <ScrollAnimationWrapper>
          <motion.div
            className='flex flex-col justify-center w-full lg:w-9/12'
            variants={scrollAnimation}
          >
            <h3 className='text-3xl lg:text-4xl font-medium leading-relaxed text-black-600'>
              Cada rol, con su propio flujo de pagos
            </h3>
            <p className='my-2 text-black-500 mb-8'>
              Diseñado para negocios que cobran mensualidades: academias,
              jardines, alquileres y más.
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
      </div>
    </div>
  );
};

export default Roles;
