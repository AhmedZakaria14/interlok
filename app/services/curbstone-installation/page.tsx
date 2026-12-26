import ServiceDetailView from '@/components/ServiceDetailView';
import {SERVICES} from '@/lib/constants';
const service = SERVICES.find(service => service.slug === 'curbstone-installation')!;
export const metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: '/services/curbstone-installation' },
};
export default function Page(){return <ServiceDetailView slug="curbstone-installation"/>}