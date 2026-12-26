import ServiceDetailView from '@/components/ServiceDetailView';
import {SERVICES} from '@/lib/constants';
const service = SERVICES.find(service => service.slug === 'outdoor-seating')!;
export const metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: '/services/outdoor-seating' },
};
export default function Page(){return <ServiceDetailView slug="outdoor-seating"/>}
