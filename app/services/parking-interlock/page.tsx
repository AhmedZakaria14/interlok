import ServiceDetailView from '@/components/ServiceDetailView';
import {SERVICES} from '@/lib/constants';
const service = SERVICES.find(service => service.slug === 'parking-interlock')!;
export const metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: '/services/parking-interlock' },
};
export default function Page(){return <ServiceDetailView slug="parking-interlock"/>}