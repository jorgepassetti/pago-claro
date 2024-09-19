import Image from 'next/image';
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import getScrollAnimation from '../utils/getScrollAnimation';
import ScrollAnimationWrapper from './Layout/ScrollAnimationWrapper';

const features = [
  'Envío de comunicados: A familias, sin depender de WhatsApp.',
  'Chat directo: Docentes y familias en contacto sin confusiones.',
  'Control de asistencia: Registro rápido y eficaz.',
  'Compartir fotos y videos: De clases y eventos, todo en un solo lugar.',
  'Gestión de alumnos: Datos organizados y accesibles.',
];

const Feature = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className='max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto'
      id='feature'
    >
      <div className='grid grid-flow-row sm:grid-flow-col grid-cols-1 sm:grid-cols-2 gap-8 p  y-8 my-12'>
        <ScrollAnimationWrapper className='flex w-full justify-end'>
          <motion.div className='h-full w-full p-4' variants={scrollAnimation}>
            <Image
              src='/assets/features.jpg'
              alt='VPN Illustrasi'
              layout='responsive'
              quality={100}
              height={485}
              width={508}
            />
          </motion.div>
        </ScrollAnimationWrapper>
        <ScrollAnimationWrapper>
          <motion.div
            className='flex flex-col items-end justify-center ml-auto w-full lg:w-9/12'
            variants={scrollAnimation}
          >
            <h3 className='text-3xl lg:text-4xl font-medium leading-relaxed text-black-600'>
              Comunicación centralizada y organización sencilla para tu academia
            </h3>
            <p className='my-2 text-black-500 mb-8'>
              Una app que se adapta a la identidad de tu institución
            </p>
            <ul className='text-black-500 self-start list-inside ml-8'>
              {features.map((feature, index) => (
                <motion.li
                  className='relative circle-check custom-list pb-3'
                  custom={{ duration: 2 + index }}
                  variants={scrollAnimation}
                  key={feature}
                  whileHover={{
                    scale: 1.1,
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

export default Feature;
