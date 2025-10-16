import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import getScrollAnimation from '../utils/getScrollAnimation';
import ScrollAnimationWrapper from './Layout/ScrollAnimationWrapper';

const HowItWorks = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <section className='py-16 bg-gray-50 mt-21' id='como-funciona'>
      <ScrollAnimationWrapper>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Main Title */}
          <h2 className='text-3xl font-extrabold text-gray-900 text-center'>
            Automatizá tus cobros en 3 pasos
          </h2>
          <p className='mt-4 text-lg text-center'>
            Sin instalar apps, sin complicaciones. Todo por WhatsApp.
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
                    alt='Configura tus planes'
                    src={'/assets/Icon/customize.svg'}
                    className='h-12 w-12'
                  />
                </div>
                <h3 className='mt-4 text-xl font-medium text-gray-900'>
                  Define tus planes
                </h3>
                <p className='mt-2 text-base'>
                  Monto mensual, conceptos extras y fechas de vencimiento.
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
                  <img
                    alt='Invita a tus clientes'
                    src={'/assets/Icon/users.svg'}
                    className='h-12 w-12'
                  />
                </div>
                <h3 className='mt-4 text-xl font-medium text-gray-900'>
                  Invita a tus clientes
                </h3>
                <p className='mt-2 text-base'>
                  Padres, inquilinos o alumnos reciben un enlace por WhatsApp.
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
                  <img
                    alt='Cobrá sin esfuerzo'
                    src={'/assets/Icon/start.svg'}
                    className='h-12 w-12'
                  />
                </div>
                <h3 className='mt-4 text-xl font-medium text-gray-900'>
                  Cobrá sin esfuerzo
                </h3>
                <p className='mt-2 text-base'>
                  Recordatorios automáticos, comprobantes y panel en tiempo
                  real.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Call to action */}
          <div className='mt-12 text-center'>
            <p className='text-gray-600'>
              <strong>Solo pagás el 1% por cada pago recibido.</strong> Sin
              costo fijo.
            </p>
          </div>
        </div>
      </ScrollAnimationWrapper>
    </section>
  );
};

export default HowItWorks;
