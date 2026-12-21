import ThoughtLeadershipEditor from '@/app/components/admin/ThoughtLeadershipEditor';
import { Box, Flex, Text } from '@radix-ui/themes';
import { use } from 'react';

interface EditThoughtLeadershipPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditThoughtLeadership({ params }: EditThoughtLeadershipPageProps) {
  // Unwrap params with React.use()
  const resolvedParams = use(params);
  const thoughtLeadershipId = resolvedParams.id;

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <Box 
        className="rounded-xl shadow-xs border border-gray-200 overflow-hidden"
        style={{
          background: 'linear-gradient(to bottom right, rgba(239, 246, 255, 0.9), rgba(255, 255, 255, 0.9), rgba(243, 232, 255, 0.9))',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)'
        }}
      >
        <div className="px-6 py-6">
          <Flex align="center" gap="3" mb="2">
            <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
            <Text size="6" weight="bold" className="text-gray-900">
              Edit <span className="text-blue-600">Thought Leadership</span>
            </Text>
          </Flex>
          <Text size="2" className="text-gray-600 ml-4">
            Update your thought leadership post and manage all content settings
          </Text>
        </div>
      </Box>

      <ThoughtLeadershipEditor thoughtLeadershipId={thoughtLeadershipId} />
    </div>
  );
}

