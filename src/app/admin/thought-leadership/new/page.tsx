"use client"
import ThoughtLeadershipEditor from '@/app/components/admin/ThoughtLeadershipEditor';
import { Box, Flex, Text } from '@radix-ui/themes';

export default function NewThoughtLeadership() {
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
              Create New <span className="text-blue-600">Thought Leadership</span>
            </Text>
          </Flex>
          <Text size="2" className="text-gray-600 ml-4">
            Write and publish your thought leadership content
          </Text>
        </div>
      </Box>

      <ThoughtLeadershipEditor />
    </div>
  );
}

