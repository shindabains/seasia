"use client";

import { CheckCircle2, Circle, Clock, XCircle } from 'lucide-react';
import { useMemo } from 'react';

type TimelineStage = {
  id: string;
  label: string;
  status: 'completed' | 'current' | 'pending' | 'rejected' | 'rework';
  description?: string;
};

interface PostTimelineProps {
  workflowStatus: string;
  requesterRole: 'Editor' | 'Author';
  history?: Array<{
    type: string;
    message: string;
    createdAt: Date | string;
    createdById: string;
    createdByName: string;
    reason?: string;
  }>;
  assignedEditorId?: string | null;
  editorAccepted?: boolean;
  // Immutable origin of the underlying post – used to decide phase 1 vs phase 2 visibility
  createdByRole?: 'Author' | 'Editor' | 'Admin' | undefined;
}

export default function PostTimeline({
  workflowStatus,
  requesterRole,
  history = [],
  assignedEditorId: _assignedEditorId,
  editorAccepted,
  createdByRole
}: PostTimelineProps) {
  const stages = useMemo(() => {
    // Phase behavior is primarily driven by who originally created the post.
    // - "Author Created" → full 2-phase flow (Author → Admin → Editor → Admin)
    // - "Editor Created" / "Admin Created" → editor-only flow (skip Author phase 1)
    const isAuthorOrigin = createdByRole === 'Author';
    const isAuthorFlow = isAuthorOrigin || (!createdByRole && requesterRole === 'Author');
    
    // Define stages based on flow
    const authorStages: TimelineStage[] = [
      {
        id: 'initiated',
        label: 'Request Initiated',
        status: 'pending',
        description: 'Post created by Author'
      },
      {
        id: 'admin_review_1',
        label: 'Admin Review (Phase 1)',
        status: 'pending',
        description: 'Admin checks the submitted post'
      },
      {
        id: 'editor_working',
        label: 'Editor Working',
        status: 'pending',
        description: 'Editor works on the assigned post'
      },
      {
        id: 'editor_request',
        label: 'Editor Request',
        status: 'pending',
        description: 'Editor requests approval from admin'
      },
      {
        id: 'admin_review_2',
        label: 'Admin Review (Phase 2)',
        status: 'pending',
        description: 'Admin reviews the editor\'s updated content'
      },
      {
        id: 'published',
        label: 'Published',
        status: 'pending',
        description: 'Post is live'
      }
    ];

    const editorStages: TimelineStage[] = [
      {
        id: 'initiated',
        label: 'Request Initiated',
        status: 'pending',
        description: 'Post created by Editor'
      },
      {
        id: 'editor_working',
        label: 'Editor Working',
        status: 'pending',
        description: 'Editor writes the content'
      },
      {
        id: 'editor_request',
        label: 'Editor Request',
        status: 'pending',
        description: 'Editor sends for approval'
      },
      {
        id: 'admin_review',
        label: 'Admin Review',
        status: 'pending',
        description: 'Admin checks the post'
      },
      {
        id: 'published',
        label: 'Published',
        status: 'pending',
        description: 'Post is live'
      }
    ];

    const baseStages = isAuthorFlow ? authorStages : editorStages;
    const processedStages: TimelineStage[] = [];

    // Analyze workflow status and history to determine current stage
    // Sort history by date to understand progression
    const sortedHistory = [...history].sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return dateA - dateB;
    });

    const hasRequestCreated = history.some(h => h.type === 'request_created');
    const hasEditorAssigned = history.some(h => h.type === 'editor_assigned');
    const hasEditorAccepted = history.some(h => h.type === 'editor_accepted') || editorAccepted;
    const hasReworkResubmitted = history.some(h => h.type === 'rework_resubmitted');

    // Latest event in history helps ignore stale flags (e.g., past rework after publish)
    const latestEventType = sortedHistory[sortedHistory.length - 1]?.type;
    const currentStatus = workflowStatus || latestEventType || 'request_created';
    const isCancelled = currentStatus === 'cancelled';
    const isRejected = currentStatus === 'rejected';
    const isRework = currentStatus === 'rework_requested';

    // Check if editor has completed work cycle (assigned -> accepted -> resubmitted)
    // This helps distinguish Phase 1 vs Phase 2 admin review
    let editorWorkCycleComplete = false;
    if (isAuthorFlow && hasEditorAssigned && hasEditorAccepted) {
      // Check if there's a rework_resubmitted or if we're back to pending_admin_review after editor work
      const editorAssignedIndex = sortedHistory.findIndex(h => h.type === 'editor_assigned');
      const editorAcceptedIndex = sortedHistory.findIndex(h => h.type === 'editor_accepted');
      if (editorAssignedIndex >= 0 && editorAcceptedIndex >= 0) {
        // Check if there's any activity after editor accepted
        const hasActivityAfterAccept = sortedHistory.some((h, idx) => 
          idx > editorAcceptedIndex && (h.type === 'rework_resubmitted' || h.type === 'request_created')
        );
        editorWorkCycleComplete = hasActivityAfterAccept || (workflowStatus === 'pending_admin_review' && hasEditorAssigned && hasEditorAccepted);
      }
    }

    // Determine current status
    let currentStageIndex = -1;
    let hasError = false;
    let errorType: 'rejected' | 'rework' | null = null;

    if (isCancelled) {
      hasError = true;
      errorType = 'rejected';
      // Find the last completed stage before cancellation
      if (hasEditorAssigned && hasEditorAccepted) {
        currentStageIndex = isAuthorFlow ? 2 : 1; // editor_working
      } else if (hasRequestCreated) {
        currentStageIndex = isAuthorFlow ? 1 : 0; // admin_review_1 or initiated
      }
    } else if (isRejected) {
      hasError = true;
      errorType = 'rejected';
      // Determine which stage was rejected
      if (editorWorkCycleComplete) {
        currentStageIndex = isAuthorFlow ? 4 : 3; // admin_review_2 or admin_review
      } else if (hasEditorAssigned && hasEditorAccepted) {
        currentStageIndex = isAuthorFlow ? 2 : 1; // editor_working
      } else {
        currentStageIndex = isAuthorFlow ? 1 : 3; // admin_review_1 or admin_review
      }
    } else if (isRework) {
      hasError = true;
      errorType = 'rework';
      // Determine which stage needs rework
      if (editorWorkCycleComplete) {
        currentStageIndex = isAuthorFlow ? 4 : 3; // admin_review_2 or admin_review
      } else if (hasEditorAssigned && hasEditorAccepted) {
        currentStageIndex = isAuthorFlow ? 2 : 1; // editor_working
      } else {
        currentStageIndex = isAuthorFlow ? 1 : 3; // admin_review_1 or admin_review
      }
    } else if (currentStatus === 'approved_published') {
      // Published - all stages completed
      currentStageIndex = baseStages.length - 1;
    } else if (isAuthorFlow) {
      // Author flow logic
      if (currentStatus === 'editor_assigned_pending_review') {
        if (hasEditorAccepted) {
          // Editor has accepted and is working
          currentStageIndex = 2; // editor_working
        } else {
          // Editor assigned but not accepted yet - transition from admin_review_1
          currentStageIndex = 1; // admin_review_1 (assignment happened, but editor hasn't accepted)
        }
      } else if (currentStatus === 'pending_admin_review') {
        // Check if this is phase 1 or phase 2
        // Special case: when the current requester is the Editor (admin view of
        // "Review & Publish Request"), this is always Phase 2, even if the
        // assignment/accept events are on an earlier workflow record.
        if (requesterRole === 'Editor') {
          currentStageIndex = 4; // admin_review_2
        } else if (editorWorkCycleComplete || (hasEditorAssigned && hasEditorAccepted && hasReworkResubmitted)) {
          // Editor has worked and resubmitted - this is phase 2
          currentStageIndex = 4; // admin_review_2
        } else if (hasEditorAssigned && hasEditorAccepted) {
          // Editor was assigned and accepted, but hasn't resubmitted yet
          // They might be working or about to submit
          currentStageIndex = 3; // editor_request (they're preparing to submit)
        } else if (hasEditorAssigned) {
          // Editor was assigned but hasn't accepted yet - still phase 1
          currentStageIndex = 1; // admin_review_1
        } else {
          // Initial request - phase 1
          currentStageIndex = 1; // admin_review_1
        }
      }
    } else {
      // Editor flow logic
      if (currentStatus === 'pending_admin_review') {
        // Editor has submitted for review
        currentStageIndex = 3; // admin_review
      } else {
        // Editor is still working (shouldn't happen in normal flow, but handle it)
        currentStageIndex = 1; // editor_working
      }
    }

    // Process each stage
    baseStages.forEach((stage, index) => {
      let status: TimelineStage['status'] = 'pending';

      // Special handling for initiated stage - always completed if request was created
      if (stage.id === 'initiated') {
        status = hasRequestCreated ? 'completed' : 'pending';
      } else if (hasError && errorType) {
        // If there's an error, mark stages appropriately
        if (index < currentStageIndex) {
          status = 'completed';
        } else if (index === currentStageIndex && currentStageIndex >= 0) {
          status = errorType;
        } else {
          status = 'pending';
        }
      } else {
        // Normal flow
        if (index < currentStageIndex) {
          status = 'completed';
        } else if (index === currentStageIndex) {
          status = 'current';
        } else {
          status = 'pending';
        }
      }

      processedStages.push({
        ...stage,
        status
      });
    });

    return processedStages;
  }, [workflowStatus, requesterRole, history, editorAccepted, createdByRole]);

  const getStageIcon = (stage: TimelineStage) => {
    switch (stage.status) {
      case 'completed':
        return (
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
        );
      case 'current':
        return (
          <Clock className="h-5 w-5 text-blue-600 animate-pulse" />
        );
      case 'rejected':
        return (
          <XCircle className="h-5 w-5 text-red-600" />
        );
      case 'rework':
        return (
          <XCircle className="h-5 w-5 text-amber-600" />
        );
      default:
        return (
          <Circle className="h-5 w-5 text-gray-300" />
        );
    }
  };

  const getStageTextColor = (stage: TimelineStage) => {
    switch (stage.status) {
      case 'completed':
        return 'text-emerald-700';
      case 'current':
        return 'text-blue-700 font-semibold';
      case 'rejected':
        return 'text-red-700';
      case 'rework':
        return 'text-amber-700';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="w-full py-3">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200" />
        
        {/* Stages */}
        <div className="relative space-y-4">
          {stages.map((stage, index) => (
            <div key={stage.id} className="relative flex items-start gap-4">
              {/* Icon */}
              <div className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white border-2 ${stage.status === 'completed' ? 'border-emerald-500' : stage.status === 'current' ? 'border-blue-500' : stage.status === 'rejected' ? 'border-red-500' : stage.status === 'rework' ? 'border-amber-500' : 'border-gray-300'}`}>
                {getStageIcon(stage)}
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <div className={`text-sm ${getStageTextColor(stage)}`}>
                  {stage.label}
                </div>
                {stage.description && (
                  <div className="text-xs text-gray-500 mt-0.5">
                    {stage.description}
                  </div>
                )}
                {stage.status === 'rework' && (
                  <div className="text-xs text-amber-600 mt-1 font-medium">
                    Rework requested
                  </div>
                )}
                {stage.status === 'rejected' && (
                  <div className="text-xs text-red-600 mt-1 font-medium">
                    Rejected
                  </div>
                )}
              </div>

              {/* Connector line to next stage */}
              {index < stages.length - 1 && (
                <div
                  className={`absolute left-5 w-0.5 ${
                    stage.status === 'completed' 
                      ? 'bg-emerald-500' 
                      : stage.status === 'current' 
                        ? 'bg-blue-500' 
                        : 'bg-gray-300'
                  }`}
                  style={{ 
                    top: '2.5rem',
                    height: '1rem',
                    zIndex: 0
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

