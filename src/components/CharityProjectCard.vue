<template>
  <article class="project-card">
    <header>
      <div class="title-row">
        <h3>{{ project.name }}</h3>
        <span :class="['status-badge', project.status]">{{ statusLabel }}</span>
      </div>
      <p class="description">{{ project.description }}</p>
    </header>

    <div class="stage-info">
      <div class="current-stage">
        <span class="stage-label">当前阶段</span>
        <div class="stage-content">
          <span class="stage-name">{{ currentMilestone?.name || '未开始' }}</span>
          <span v-if="currentMilestone" :class="['milestone-dot', currentMilestone.status]"></span>
        </div>
      </div>
      <div class="next-deadline" v-if="nextMilestone">
        <span class="stage-label">下一阶段截止</span>
        <span class="deadline-date">{{ nextMilestone.deadline }}</span>
      </div>
    </div>

    <div class="milestone-timeline">
      <div
        v-for="(milestone, index) in project.milestones"
        :key="milestone.id"
        :class="['milestone-node', milestone.status]"
      >
        <div class="node-dot"></div>
        <div class="node-line" v-if="index < project.milestones.length - 1"></div>
        <span class="node-label">{{ milestone.name }}</span>
      </div>
    </div>

    <footer>
      <div class="progress-text">
        <span>已完成 {{ completedMilestones }}/{{ project.milestones.length }} 阶段</span>
        <span class="amount">¥{{ project.currentAmount.toLocaleString('zh-CN') }} / ¥{{ project.targetAmount.toLocaleString('zh-CN') }}</span>
      </div>
    </footer>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { MilestoneStatus, ProjectStatus, ProjectStatusLabel } from '@/constants/enums';
import type { CharityProject, ProjectMilestone } from '@/types/charity';

const props = defineProps<{
  project: CharityProject;
}>();

const statusLabel = computed(() => ProjectStatusLabel[props.project.status]);

const currentMilestone = computed<ProjectMilestone | undefined>(() => {
  return props.project.milestones.find((m) => m.status === MilestoneStatus.IN_PROGRESS);
});

const nextMilestone = computed<ProjectMilestone | undefined>(() => {
  const inProgressIndex = props.project.milestones.findIndex((m) => m.status === MilestoneStatus.IN_PROGRESS);
  if (inProgressIndex !== -1 && inProgressIndex < props.project.milestones.length - 1) {
    return props.project.milestones[inProgressIndex + 1];
  }
  return props.project.milestones.find((m) => m.status === MilestoneStatus.PENDING);
});

const completedMilestones = computed(() => {
  return props.project.milestones.filter((m) => m.status === MilestoneStatus.COMPLETED).length;
});
</script>

<style scoped lang="scss">
.project-card {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1rem 1.1rem;
  border: 1px solid rgba(133, 221, 160, 0.24);
  background: linear-gradient(145deg, rgba(18, 58, 44, 0.88), rgba(12, 35, 32, 0.78));
  box-shadow: inset 0 0 24px rgba(125, 216, 125, 0.08);
}

.title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

h3 {
  margin: 0;
  color: var(--text);
  font-size: 1.05rem;
  font-weight: 600;
}

.status-badge {
  padding: 0.2rem 0.6rem;
  border-radius: 0.25rem;
  font-size: 0.72rem;
  font-weight: 500;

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

.description {
  margin: 0.4rem 0 0;
  color: var(--muted);
  font-size: 0.78rem;
  line-height: 1.5;
}

.stage-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  padding: 0.7rem 0.8rem;
  background: rgba(218, 246, 213, 0.055);
}

.stage-label {
  display: block;
  margin-bottom: 0.3rem;
  color: var(--muted);
  font-size: 0.72rem;
}

.stage-content {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.stage-name {
  color: var(--accent);
  font-size: 0.9rem;
  font-weight: 600;
}

.deadline-date {
  color: var(--gold);
  font-size: 0.9rem;
  font-weight: 600;
}

.milestone-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  animation: pulse 1.5s ease-in-out infinite;

  &.IN_PROGRESS {
    background: #36b37e;
    box-shadow: 0 0 8px rgba(54, 179, 126, 0.6);
  }

  &.COMPLETED {
    background: #8592a3;
    animation: none;
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.2);
  }
}

.milestone-timeline {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 0.5rem 0.2rem;
}

.milestone-node {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;

  .node-dot {
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 50%;
    background: rgba(133, 146, 163, 0.3);
    border: 2px solid rgba(133, 146, 163, 0.5);
    z-index: 1;
  }

  .node-line {
    position: absolute;
    top: 0.35rem;
    left: 50%;
    width: 100%;
    height: 2px;
    background: rgba(133, 146, 163, 0.3);
  }

  .node-label {
    margin-top: 0.5rem;
    color: var(--muted);
    font-size: 0.68rem;
    text-align: center;
    white-space: nowrap;
  }

  &.COMPLETED {
    .node-dot {
      background: #36b37e;
      border-color: #36b37e;
    }

    .node-line {
      background: linear-gradient(90deg, #36b37e, #36b37e);
    }

    .node-label {
      color: #36b37e;
    }
  }

  &.IN_PROGRESS {
    .node-dot {
      background: #36b37e;
      border-color: #36b37e;
      box-shadow: 0 0 10px rgba(54, 179, 126, 0.6);
      animation: pulse 1.5s ease-in-out infinite;
    }

    .node-line {
      background: linear-gradient(90deg, #36b37e, rgba(133, 146, 163, 0.3));
    }

    .node-label {
      color: var(--accent);
      font-weight: 600;
    }
  }

  &.PENDING {
    .node-dot {
      background: transparent;
    }
  }
}

footer {
  padding-top: 0.5rem;
  border-top: 1px solid rgba(133, 221, 160, 0.15);
}

.progress-text {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--muted);
  font-size: 0.78rem;

  .amount {
    color: var(--gold);
    font-weight: 500;
  }
}
</style>
