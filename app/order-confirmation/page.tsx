import PageShell from '@/components/page-shell';
import OrderConfirmationView from '@/components/order-confirmation-view';
export default async function OrderConfirmationPage({ searchParams }: { searchParams: Promise<{ reference?: string }> }) {
  const { reference } = await searchParams;
  return <PageShell><OrderConfirmationView reference={reference || 'DEMO-REFERENCE'}/></PageShell>;
}
