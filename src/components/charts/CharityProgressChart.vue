<template>
  <div class="project-progress">
    <article v-for="project in projects" :key="project.id" class="project-item">
      <header class="project-header">
        <div class="project-title">
          <span class="project-name">{{ project.name }}</span>
          <span :class="['status-tag', project.status]">{{ statusLabel(project.status) }}</span>
        </div>
        <div class="project-percentage">
          <strong>{{ overallProgress(project) }}%</strong>
          <span class="milestone-count">已完成 {{ completedCount(project) }}/{{ project.milestones.length }} 阶段</span>
        </div>
      </header>

      <div class="milestone-track">
        <div
          v-for="(milestone, index) in project.milestones"
          :key="milestone.id"
          :class="['milestone-segment', milestone.status]"
          :style="{ flex: 1 }"
        >
          <div class="segment-bar">
            <div class="segment-fill"></div>
          </div>
          <div class="segment-node" :style="{ left: index === project.milestones.length - 1 ? '100%' : `${((index + 1) / project.milestones.length) * 100}%` }">
            <div class="node-dot"></div>
            <div class="node-info">
              <span class="node-name">{{ milestone.name }}</span>
              <span class="node-date" :class="{ 'is-overdue': isOverdue(milestone) }">
                {{ milestone.status === 'COMPLETED' ? `完成于 ${milestone.completedAt}` : `截止 ${milestone.deadline}` }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <footer class="project-footer">
        <span class="amount-info">
          ¥{{ project.currentAmount.toLocaleString('zh-CN') }} / ¥{{ project.targetAmount.toLocaleString('zh-CN') }}
        </span>
        <span class="participant-info">
          {{ project.participants }} 人参与
        </span>
      </footer>
    </article>
  </div>
</template>

<script setup lang="ts">
import { MilestoneStatus, ProjectStatus, ProjectStatusLabel } from '@/constants/enums';
import type { CharityProject, ProjectMilestone } from '@/types/charity';

defineProps<{
  projects: CharityProject[];
}>();

function statusLabel(status: ProjectStatus): string {
  return ProjectStatusLabel[status];
}

function overallProgress(project: CharityProject): number {
  return Math.round((project.currentAmount / project.targetAmount) * 100);
}

function completedCount(project: CharityProject): number {
  return project.milestones.filter((m) => m.status === MilestoneStatus.COMPLETED).length;
}

function isOverdue(milestone: ProjectMilestone): boolean {
  if (milestone.status === MilestoneStatus.COMPLETED) return false;
  const today = new Date('2026-06-18');
  const deadline = new Date(milestone.deadline);
  return deadline < today;
}
</script>

<style scoped lang="scss">
.project-progress {
  display: grid;
  gap: 1rem;
}

.project-item {
  padding: 0.9rem;
  background: rgba(218, 246, 213, 0.055);
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.2rem;
}

.project-title {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.project-name {
  color: var(--text);
  font-size: 0.95rem;
  font-weight: 600;
}

.status-tag {
  display: inline-block;
  padding: 0.15rem 0.5rem;
  border-radius: 0.2rem;
  font-size: 0.7rem;
  width: fit-content;

  &.UPCOMING {
    color: #f2c94c;
    background: rgba(242, 201, 76, 0.15);
  }

  &.ACTIVE {
    color: #36b37e;
    background: rgba(54, 179, 126, 0.15);
  }

  &.COMPLETED {
    color: #8592a3;
    background: rgba(133, 146, 163, 0.15);
  }
}

.project-percentage {
  text-align: right;

  strong {
    display: block;
    color: var(--gold);
    font-size: 1.4rem;
    line-height: 1;
  }

  .milestone-count {
    display: block;
    margin-top: 0.3rem;
    color: var(--muted);
    font-size: 0.72rem;
  }
}

.milestone-track {
  position: relative;
  display: flex;
  align-items: center;
  height: 2.5rem;
  margin: 1rem 0 2rem;
  padding: 0 0.35rem;
}

.milestone-segment {
  position: relative;
  height: 100%;

  &:last-child {
    .segment-bar {
      &::after {
        display: none;
      }
    }
  }
}

.segment-bar {
  position: relative;
  height: 4px;
  margin-top: 1.05rem;
  background: rgba(133, 146, 163, 0.25);

  .segment-fill {
    height: 100%;
    width: 100%;
    background: transparent;
    transition: background 0.3s ease;
  }

  &::after {
    content: '';
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 1px;
    height: 8px;
    background: rgba(133, 146, 163, 0.4);
  }
}

.milestone-segment.COMPLETED {
  .segment-fill {
    background: linear-gradient(90deg, #36b37e, #36b37e);
  }
}

.milestone-segment.IN_PROGRESS {
  .segment-fill {
    background: linear-gradient(90deg, #36b37e, rgba(54, 179, 126, 0.3));
    animation: shimmer 2s ease-in-out infinite;
  }
}

@keyframes shimmer {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.6;
  }
}

.segment-node {
  position: absolute;
  top: 50%;
  transform: translateX(-50%);
  z-index: 2;

  .node-dot {
    width: 0.85rem;
    height: 0.85rem;
    border-radius: 50%;
    background: rgba(133, 146, 163, 0.4);
    border: 2px solid rgba(133, 146, 163, 0.6);
    margin: 0 auto;
    transition: all 0.3s ease;
  }

  .node-info {
    position: absolute;
    top: 1.2rem;
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
    text-align: center;
  }

  .node-name {
    display: block;
    color: var(--muted);
    font-size: 0.7rem;
    margin-bottom: 0.2rem;
  }

  .node-date {
    display: block;
    color: var(--muted);
    font-size: 0.65rem;
    opacity: 0.8;

    &.is-overdue {
      color: #e74c3c;
    }
  }
}

.milestone-segment.COMPLETED .segment-node,
.milestone-segment.IN_PROGRESS .segment-node {
  .node-dot {
    background: #36b37e;
    border-color: #36b37e;
  }

  .node-name {
    color: var(--text);
    font-weight: 500;
  }
}

.milestone-segment.IN_PROGRESS .segment-node {
  .node-dot {
    box-shadow: 0 0 12px rgba(54, 179, 126, 0.7);
    animation: pulse 1.5s ease-in-out infinite;
  }

  .node-name {
    color: var(--accent);
    font-weight: 600;
  }
}

.milestone-segment.PENDING .segment-node {
  .node-dot {
    background: transparent;
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 12px rgba(54, 179, 126, 0.7);
  }
  50% {
    transform: scale(1.15);
    box-shadow: 0 0 20px rgba(54, 179, 126, 0.9);
  }
}

.project-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 0.6rem;
  border-top: 1px solid rgba(133, 221, 160, 0.12);
  color: var(--muted);
  font-size: 0.75rem;

  .amount-info {
    color: var(--gold);
    font-weight: 500;
  }

  .participant-info {
    opacity: 0.9;
  }
}
</style>

