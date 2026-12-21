import PortfolioDashboard from '@/app/components/admin/PortfolioDashboard';
import { EditorAndAbove } from '@/app/components/admin/RBACGuard';

export default function AdminPortfoliosPage() {
  return (
    <EditorAndAbove>
      <main className="p-4 md:p-6 lg:p-8">
        <PortfolioDashboard />
      </main>
    </EditorAndAbove>
  );
}

