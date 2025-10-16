import Feature from '../components/Feature';
import Pricing from '../components/Pricing';
import Hero from '../components/Hero';
import Layout from '../components/Layout/Layout';
import SeoHead from '../components/SeoHead';
import Roles from '../components/Roles';
import HowItWorks from '../components/HowItWorks';

export default function Home() {
  return (
    <>
      <SeoHead
        title='PagoClaro – Automatizá los pagos de tu academia, jardín o alquiler'
        description='Olvidate de perseguir pagos. Con PagoClaro envías recordatorios por WhatsApp, recibís comprobantes y controlás quién está al día. Solo pagás 1% por cobro.'
        image='/og-pagoClaro.jpg'
        url='https://pagoclaro.com'
        keywords='gestión de pagos, academias, jardines de infantes, alquileres, cobros recurrentes, WhatsApp pagos, sistema de pagos para emprendedores'
      />
      <Layout>
        <Hero />
        <Feature />
        <Roles />
        <HowItWorks />
        <Pricing />
      </Layout>
    </>
  );
}
