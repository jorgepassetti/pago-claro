import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import getScrollAnimation from '../utils/getScrollAnimation';
import ScrollAnimationWrapper from './Layout/ScrollAnimationWrapper';
//import mockupImage from '../assets/mockup.png'; // Replace with your actual mockup image path
// import { ReactComponent as CustomizeIcon } from '../assets/Icon/customize.svg'; // Replace with your actual SVG paths
// import { ReactComponent as UsersIcon } from '../assets/Icon/users.svg';
// import { ReactComponent as StartIcon } from '../assets/Icon/start.svg';

const HowItWorks = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <section className='py-16 bg-gray-50 mt-21' id='como-funciona'>
      <ScrollAnimationWrapper>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Main Title */}
          <h2 className='text-3xl font-extrabold text-gray-900 text-center'>
            Fácil de implementar, más fácil de usar
          </h2>
          <p className='mt-4 text-lg text-center'>
            En 3 pasos tu academia tendrá su app personalizada
          </p>

          {/* Steps */}
          <div className='mt-10 grid grid-cols-1 md:grid-cols-3 gap-8'>
            {/* Step 1 */}
            <motion.div
              className='flex items-center justify-start sm:justify-center py-4 sm:py-6 w-8/12 px-4 sm:w-auto mx-auto sm:mx-0'
              custom={{ duration: 4 }}
              variants={scrollAnimation}
            >
              <div className='flex flex-col items-center text-center'>
                <div className='flex-shrink-0'>
                  <img
                    alt='App para academias'
                    src={'assets/Icon/customize.svg'}
                    className='h-12 w-12'
                  />
                </div>
                <h3 className='mt-4 text-xl font-medium text-gray-900'>
                  Personaliza tu app
                </h3>
                <p className='mt-2 text-base '>
                  Cargamos tu logo, colores y datos.
                </p>
              </div>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              className='flex items-center justify-start sm:justify-center py-4 sm:py-6 w-8/12 px-4 sm:w-auto mx-auto sm:mx-0'
              custom={{ duration: 5 }}
              variants={scrollAnimation}
            >
              <div className='flex flex-col items-center text-center'>
                <div className='flex-shrink-0'>
                  {/* <UsersIcon className='h-12 w-12 text-indigo-600' /> */}
                  <img
                    alt='App para academias'
                    src={'assets/Icon/users.svg'}
                    className='h-12 w-12'
                  />
                </div>
                <h3 className='mt-4 text-xl font-medium text-gray-900'>
                  Configura los usuarios
                </h3>
                <p className='mt-2 text-base '>
                  Añade docentes, alumnos y familias.
                </p>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              className='flex items-center justify-start sm:justify-center py-4 sm:py-6 w-8/12 px-4 sm:w-auto mx-auto sm:mx-0'
              custom={{ duration: 6 }}
              variants={scrollAnimation}
            >
              <div className='flex flex-col items-center text-center'>
                <div className='flex-shrink-0'>
                  {/* <StartIcon className='h-12 w-12 text-indigo-600' /> */}
                  <img
                    alt='App para academias'
                    src={'assets/Icon/start.svg'}
                    className='h-12 w-12'
                  />
                </div>
                <h3 className='mt-4 text-xl font-medium text-gray-900'>
                  ¡Empieza a usarla!
                </h3>
                <p className='mt-2 text-base'>
                  Comunícate, organiza y comparte desde el primer día.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Mockup Image */}
          <div className='mt-16 flex justify-center'>
            {/* <img
            src={mockupImage}
            alt='Mockup del proceso paso a paso'
            className='w-full max-w-4xl rounded-lg shadow-lg'
          /> */}
          </div>
        </div>
      </ScrollAnimationWrapper>
    </section>
  );
};

export default HowItWorks;
