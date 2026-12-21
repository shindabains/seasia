import PortfolioEditor from '@/app/components/admin/PortfolioEditor';
import { EditorAndAbove } from '@/app/components/admin/RBACGuard';

interface AdminPortfolioPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function AdminPortfolioEditPage({ params }: AdminPortfolioPageProps) {
  const { id } = await params;
  return (
    <EditorAndAbove>
      <main className="p-4 md:p-6 lg:p-8">
        <PortfolioEditor id={id} />
      </main>
    </EditorAndAbove>
  );
}

