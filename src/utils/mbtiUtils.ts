import { mbtiQuestions, MBTIQuestion } from '../data/mbtiQuestions';
import { mbtiTypes } from '../data/mbtiTypes';

export interface TestResult {
  type: string;
  scores: {
    E: number;
    I: number;
    S: number;
    N: number;
    T: number;
    F: number;
    J: number;
    P: number;
  };
  percentages: {
    E: number;
    I: number;
    S: number;
    N: number;
    T: number;
    F: number;
    J: number;
    P: number;
  };
  timestamp: number;
}

export interface UserAnswer {
  questionId: number;
  selectedOption: number;
  dimension: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
  value: number;
}

export const calculateMBTIResult = (answers: UserAnswer[]): TestResult => {
  const scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
  };

  // 计算各维度得分
  answers.forEach(answer => {
    scores[answer.dimension] += answer.value;
  });

  // 计算百分比
  const maxScorePerDimension = mbtiQuestions.length * 2; // 每个维度最多得分
  const percentages = {
    E: Math.round((scores.E / maxScorePerDimension) * 100),
    I: Math.round((scores.I / maxScorePerDimension) * 100),
    S: Math.round((scores.S / maxScorePerDimension) * 100),
    N: Math.round((scores.N / maxScorePerDimension) * 100),
    T: Math.round((scores.T / maxScorePerDimension) * 100),
    F: Math.round((scores.F / maxScorePerDimension) * 100),
    J: Math.round((scores.J / maxScorePerDimension) * 100),
    P: Math.round((scores.P / maxScorePerDimension) * 100)
  };

  // 确定性格类型
  const type = 
    (percentages.E > percentages.I ? 'E' : 'I') +
    (percentages.S > percentages.N ? 'S' : 'N') +
    (percentages.T > percentages.F ? 'T' : 'F') +
    (percentages.J > percentages.P ? 'J' : 'P');

  return {
    type,
    scores,
    percentages,
    timestamp: Date.now()
  };
};

export const getMBTITypeInfo = (type: string) => {
  return mbtiTypes[type];
};

export const saveTestResult = (result: TestResult): void => {
  const existingResults = getTestResults();
  const newResults = [result, ...existingResults.slice(0, 9)]; // 保留最近10次结果
  localStorage.setItem('mbti_test_results', JSON.stringify(newResults));
};

export const getTestResults = (): TestResult[] => {
  const saved = localStorage.getItem('mbti_test_results');
  return saved ? JSON.parse(saved) : [];
};

export const clearTestResults = (): void => {
  localStorage.removeItem('mbti_test_results');
};

export const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getDimensionDescription = (dimension: string, percentage: number): string => {
  const descriptions: Record<string, { low: string; high: string }> = {
    E: {
      low: '内向型 - 更喜欢独处，从内心世界获得能量',
      high: '外向型 - 更喜欢与人交往，从外部世界获得能量'
    },
    I: {
      low: '外向型 - 更喜欢与人交往，从外部世界获得能量',
      high: '内向型 - 更喜欢独处，从内心世界获得能量'
    },
    S: {
      low: '直觉型 - 更关注可能性和未来',
      high: '感觉型 - 更关注现实和细节'
    },
    N: {
      low: '感觉型 - 更关注现实和细节',
      high: '直觉型 - 更关注可能性和未来'
    },
    T: {
      low: '情感型 - 更关注价值观和人际关系',
      high: '思考型 - 更关注逻辑和客观分析'
    },
    F: {
      low: '思考型 - 更关注逻辑和客观分析',
      high: '情感型 - 更关注价值观和人际关系'
    },
    J: {
      low: '感知型 - 更喜欢灵活和自发的选择',
      high: '判断型 - 更喜欢计划和确定的选择'
    },
    P: {
      low: '判断型 - 更喜欢计划和确定的选择',
      high: '感知型 - 更喜欢灵活和自发的选择'
    }
  };

  const desc = descriptions[dimension];
  if (percentage > 60) return desc.high;
  if (percentage < 40) return desc.low;
  return `平衡型 - ${desc.high.split(' - ')[1]} 和 ${desc.low.split(' - ')[1]} 的结合`;
};