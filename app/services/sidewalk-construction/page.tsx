import ServiceDetailView from '@/components/ServiceDetailView';
import {SERVICES} from '@/lib/constants';
const service = SERVICES.find(service => service.slug === 'sidewalk-construction')!;
export const metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: '/services/sidewalk-construction' },
};
export default function Page(){return <ServiceDetailView slug="sidewalk-construction"/>}