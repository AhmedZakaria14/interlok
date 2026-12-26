import ServiceDetailView from '@/components/ServiceDetailView';
import {SERVICES} from '@/lib/constants';
const service = SERVICES.find(service => service.slug === 'garden-walkways')!;
export const metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: '/services/garden-walkways' },
};
export default function Page(){return <ServiceDetailView slug="garden-walkways"/>}