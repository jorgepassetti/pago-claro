import React, { useState } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import Stars from '../public/assets/Icon/stars.svg';

const Testimoni = ({
  listTestimoni = [
    {
      name: 'Academia Ritmo y Danza',
      image: '/assets/avatar-glee.png', // ← puedes usar un logo genérico o avatar
      city: 'Córdoba',
      country: ' Argentina',
      rating: '4.8',
      testimoni:
        'Antes perdía horas al mes llamando a padres para cobrar las mensualidades. Con PagoClaro, los recordatorios automáticos por WhatsApp y el panel que muestra quién pagó y quién no me ahorraron más de 10 horas al mes. ¡Y mis ingresos aumentaron porque ahora pagan a tiempo!',
    },
  ],
}) => {
  const settings = {
    dots: true,
    customPaging: function (i) {
      return (
        <a className=''>
          <span className='mx-2 rounded-l-full rounded-r-full h-4 w-4 block cursor-pointer transition-all'></span>
        </a>
      );
    },
    dotsClass: 'slick-dots w-max absolute mt-20',
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 770,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const testimonial = listTestimoni[0];

  return (
    <Slider
      {...settings}
      arrows={false}
      className='flex items-stretch justify-items-stretch'
    >
      <div className='px-3 flex items-stretch'>
        <div className='border-2 border-gray-500 hover:border-orange-500 transition-all rounded-lg p-8 flex flex-col'>
          <div className='flex flex-col xl:flex-row w-full items-stretch xl:items-center'>
            <div className='flex order-2 xl:order-1'>
              <Image
                src={testimonial.image}
                height={50}
                width={50}
                alt='Logo de la academia'
                className='rounded-lg object-cover'
              />
              <div className='flex flex-col ml-5 text-left'>
                <p className='text-lg text-black-600 capitalize'>
                  {testimonial.name}
                </p>
                <p className='text-sm text-black-500 capitalize'>
                  {testimonial.city}, {testimonial.country}
                </p>
              </div>
            </div>
            <div className='flex flex-none items-center ml-auto order-1 xl:order-2'>
              <p className='text-sm'>{testimonial.rating}</p>
              <span className='flex ml-4'>
                <Stars className='h-4 w-4' />
              </span>
            </div>
          </div>
          <p className='mt-5 text-left'>“{testimonial.testimoni}”</p>
        </div>
      </div>
    </Slider>
  );
};

export default Testimoni;
