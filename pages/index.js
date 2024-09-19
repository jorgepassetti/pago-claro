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
      <SeoHead title='Academia Conectada' />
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
