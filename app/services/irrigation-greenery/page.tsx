import ServiceDetailView from '@/components/ServiceDetailView';
import {SERVICES} from '@/lib/constants';
const service = SERVICES.find(service => service.slug === 'irrigation-greenery')!;
export const metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: '/services/irrigation-greenery' },
};
export default function Page(){return <ServiceDetailView slug="irrigation-greenery"/>}
