import React from 'react';
import Instagram from '../../public/assets/Icon/instagram.svg';

const Footer = () => {
  return (
    <div className='bg-white-300 pt-44 pb-16'>
      <div className='max-w-screen-xl w-full mx-auto px-6 sm:px-8 lg:px-16 grid grid-rows-6 sm:grid-rows-1 grid-flow-row sm:grid-flow-col grid-cols-3 sm:grid-cols-12 gap-4'>
        <div className='row-span-2 sm:col-span-4 col-start-1 col-end-4 sm:col-end-5 flex flex-col items-start'>
          <span className='text-xl font-bold text-black-600 mb-6'>
            Pago<span className='text-orange-500'>Claro</span>
          </span>
          <p className='mb-4'>
            <strong className='font-medium'>PagoClaro</strong> automatiza los
            cobros recurrentes de tu academia, jardín o alquiler. Solo pagás el
            1% por cobro recibido.
          </p>
          <div className='flex w-full mt-2 mb-8 -mx-2'>
            <div
              onClick={() =>
                window.open(
                  'https://wa.me/543512136977?text=Hola%2C%20quiero%20probar%20PagoClaro',
                  '_blank',
                )
              }
              className='mx-2 bg-white-500 rounded-full items-center justify-center flex p-2 shadow-md cursor-pointer'
            >
              <svg
                className='h-6 w-6 text-green-500'
                fill='currentColor'
                viewBox='0 0 24 24'
              >
                <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.199 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z' />
              </svg>
            </div>
            <div
              onClick={() =>
                window.open('https://www.instagram.com/pagoclaro', '_blank')
              }
              className='mx-2 bg-white-500 rounded-full items-center justify-center flex p-2 shadow-md cursor-pointer'
            >
              <Instagram className='h-6 w-6' />
            </div>
          </div>
          <p className='text-gray-400'>
            ©{new Date().getFullYear()} - PagoClaro
          </p>
        </div>

        <div className='row-span-2 sm:col-span-2 sm:col-start-7 sm:col-end-9 flex flex-col'>
          <p className='text-black-600 mb-4 font-medium text-lg'>Producto</p>
          <ul className='text-black-500'>
            <li
              className='my-2 hover:text-orange-500 cursor-pointer transition-all'
              onClick={() =>
                document
                  .getElementById('feature')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Funcionalidades
            </li>
            <li
              className='my-2 hover:text-orange-500 cursor-pointer transition-all'
              onClick={() =>
                document
                  .getElementById('pricing')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Precios
            </li>
            <li
              className='my-2 hover:text-orange-500 cursor-pointer transition-all'
              onClick={() =>
                document
                  .getElementById('como-funciona')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Cómo funciona
            </li>
          </ul>
        </div>

        <div className='row-span-2 sm:col-span-2 sm:col-start-9 sm:col-end-11 flex flex-col'>
          <p className='text-black-600 mb-4 font-medium text-lg'>Soporte</p>
          <ul className='text-black-500'>
            <li
              className='my-2 hover:text-orange-500 cursor-pointer transition-all'
              onClick={() =>
                window.open(
                  'https://wa.me/543512136977?text=Hola%2C%20necesito%20ayuda%20con%20PagoClaro',
                  '_blank',
                )
              }
            >
              Contacto vía WhatsApp
            </li>
            <li className='my-2 hover:text-orange-500 cursor-pointer transition-all'>
              Preguntas frecuentes
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
