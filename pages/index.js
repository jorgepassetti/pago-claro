import Feature from '../components/Feature';
import Pricing from '../components/Pricing';
import Hero from '../components/Hero';
import Layout from '../components/Layout/Layout';
import SeoHead from '../components/SeoHead';
import Roles from '../components/Roles';

export default function Home() {
  return (
    <>
      <SeoHead title='Academia Conectada' />
      <Layout>
        <Hero />
        <Feature />
        <Roles />
        <Pricing />
      </Layout>
    </>
  );
}
