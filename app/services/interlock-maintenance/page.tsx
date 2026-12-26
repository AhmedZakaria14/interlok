import ServiceDetailView from '@/components/ServiceDetailView';
import {SERVICES} from '@/lib/constants';
const service = SERVICES.find(service => service.slug === 'interlock-maintenance')!;
export const metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: '/services/interlock-maintenance' },
};
export default function Page(){return <ServiceDetailView slug="interlock-maintenance"/>}