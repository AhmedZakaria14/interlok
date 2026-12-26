import ServiceDetailView from '@/components/ServiceDetailView';
import {SERVICES} from '@/lib/constants';
const service = SERVICES.find(service => service.slug === 'parks-landscaping')!;
export const metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: '/services/parks-landscaping' },
};
export default function Page(){return <ServiceDetailView slug="parks-landscaping"/>}
