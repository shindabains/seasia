import PortfolioEditor from '@/app/components/admin/PortfolioEditor';
import { EditorAndAbove } from '@/app/components/admin/RBACGuard';

export default function AdminPortfolioNewPage() {
  return (
    <EditorAndAbove>
      <main className="p-4 md:p-6 lg:p-8">
        <PortfolioEditor />
      </main>
    </EditorAndAbove>
  );
}

