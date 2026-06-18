import { MilestoneStatus, ProjectStatus } from '@/constants/enums';
import type { CharityProject, ProjectMilestone } from '@/types/charity';

const statuses = Object.values(ProjectStatus);
const milestoneStatuses = Object.values(MilestoneStatus);

const milestoneTemplates = [
  [
    { name: '项目启动', description: '完成团队组建和前期调研' },
    { name: '场地勘测', description: '完成屋顶场地勘测和方案设计' },
    { name: '基础设施', description: '完成种植区和灌溉系统建设' },
    { name: '植物种植', description: '完成绿植种植和生态系统搭建' },
    { name: '运营启动', description: '正式对外开放，开始社区运营' }
  ],
  [
    { name: '前期调研', description: '完成湿地生态现状调查评估' },
    { name: '清淤治理', description: '完成河道清淤和污染源治理' },
    { name: '植被恢复', description: '完成本土湿地植物种植' },
    { name: '生态监测', description: '建立湿地生态监测系统' },
    { name: '验收交付', description: '项目验收并移交管理' }
  ],
  [
    { name: '站点选址', description: '完成社区站点选址和居民调研' },
    { name: '场地装修', description: '完成回收站点装修和设备安装' },
    { name: '系统搭建', description: '完成回收分类系统和积分系统' },
    { name: '志愿者培训', description: '完成志愿者招募和操作培训' },
    { name: '正式运营', description: '回收站正式对外开放运营' }
  ],
  [
    { name: '课程研发', description: '完成绿色教育课程体系设计' },
    { name: '教具准备', description: '完成教学教具和实验器材准备' },
    { name: '教师培训', description: '完成授课教师培训和试讲' },
    { name: '试点授课', description: '在试点学校开展首轮课程' },
    { name: '全面推广', description: '课程体系全面推广落地' }
  ],
  [
    { name: '平台开发', description: '完成打卡平台和积分系统开发' },
    { name: '合作对接', description: '完成企业和机构合作对接' },
    { name: '宣传推广', description: '完成活动宣传和用户招募' },
    { name: '活动执行', description: '挑战赛正式启动并持续运营' },
    { name: '总结颁奖', description: '活动总结表彰和数据发布' }
  ],
  [
    { name: '沿岸勘测', description: '完成海岸带污染现状勘测' },
    { name: '团队组建', description: '完成志愿者招募和培训' },
    { name: '清洁行动', description: '组织多轮海岸清洁活动' },
    { name: '生态修复', description: '完成海岸带生态修复工程' },
    { name: '长效机制', description: '建立海岸保护长效机制' }
  ]
];

function generateMilestones(
  projectIndex: number,
  startDate: string,
  endDate: string,
  targetAmount: number,
  overallProgress: number
): ProjectMilestone[] {
  const templates = milestoneTemplates[projectIndex % milestoneTemplates.length];
  const start = new Date(startDate);
  const end = new Date(endDate);
  const totalDays = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
  const milestoneCount = templates.length;
  const amountPerMilestone = targetAmount / milestoneCount;

  return templates.map((template, idx) => {
    const milestoneProgress = (idx + 1) / milestoneCount;
    const milestoneDay = Math.round(totalDays * milestoneProgress);
    const deadline = new Date(start.getTime() + milestoneDay * 24 * 60 * 60 * 1000);
    const completedThreshold = (idx + 1) / milestoneCount;

    let status: MilestoneStatus;
    let completedAt: string | undefined;

    if (overallProgress >= completedThreshold) {
      status = MilestoneStatus.COMPLETED;
      const completedDay = Math.round(totalDays * completedThreshold * 0.9);
      completedAt = new Date(start.getTime() + completedDay * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    } else if (overallProgress >= idx / milestoneCount) {
      status = MilestoneStatus.IN_PROGRESS;
    } else {
      status = MilestoneStatus.PENDING;
    }

    return {
      id: `ms-${projectIndex + 1}-${idx + 1}`,
      name: template.name,
      description: template.description,
      targetAmount: Math.round(amountPerMilestone),
      deadline: deadline.toISOString().slice(0, 10),
      status,
      completedAt
    };
  });
}

export function createCharityMock(): CharityProject[] {
  return [
    '城市屋顶花园',
    '河岸湿地修复',
    '社区旧物循环站',
    '儿童绿色课堂',
    '零碳通勤挑战',
    '海岸清洁行动'
  ].map((name, index) => {
    const targetAmount = 50000 + index * 18000;
    const currentAmount = index === 5 ? targetAmount : Math.round(targetAmount * (0.36 + index * 0.09));
    const overallProgress = currentAmount / targetAmount;
    const startDate = `2026-${String((index % 6) + 1).padStart(2, '0')}-01`;
    const endDate = `2026-${String((index % 6) + 7).padStart(2, '0')}-28`;

    return {
      id: `cp-${index + 1}`,
      name,
      description: `${name}项目连接居民、学校和志愿者，持续改善城市低碳生活基础设施。`,
      targetAmount,
      currentAmount,
      participants: 240 + index * 87,
      startDate,
      endDate,
      status: statuses[index % statuses.length],
      milestones: generateMilestones(index, startDate, endDate, targetAmount, overallProgress)
    };
  });
}

