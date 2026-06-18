import type { MilestoneStatus, ProjectStatus } from '@/constants/enums';

export interface ProjectMilestone {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  deadline: string;
  status: MilestoneStatus;
  completedAt?: string;
}

export interface CharityProject {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  participants: number;
  startDate: string;
  endDate: string;
  status: ProjectStatus;
  milestones: ProjectMilestone[];
}

export interface CharityDonationRank {
  name: string;
  value: number;
  extra?: string;
}
