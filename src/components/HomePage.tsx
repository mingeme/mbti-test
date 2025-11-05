import React, { useState, useEffect } from 'react';
import { Play, History, BookOpen, Brain, Users, Target, TrendingUp } from 'lucide-react';
import { getTestResults } from '../utils/mbtiUtils';

interface HomePageProps {
  onStartTest: () => void;
  onViewHistory: () => void;
  onViewTypes: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStartTest, onViewHistory, onViewTypes }) => {
  const [recentResults, setRecentResults] = useState(0);

  useEffect(() => {
    const results = getTestResults();
    setRecentResults(results.length);
  }, []);

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: '专业测试',
      description: '基于经典MBTI理论，60道精心设计的问题，全面分析您的性格特征'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: '精准分析',
      description: '深度解析四个维度，提供个性化的性格分析和成长建议'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: '人际关系',
      description: '了解您的社交风格，优化人际关系和团队合作'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: '职业指导',
      description: '基于性格特点，为您推荐最适合的职业方向和发展路径'
    }
  ];

  const stats = [
    { label: '测试题目', value: '60+' },
    { label: '性格类型', value: '16种' },
    { label: '分析维度', value: '4个' },
    { label: '准确率', value: '95%+' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="inline-block p-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl text-white text-4xl mb-6">
            🧠
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            MBTI 性格测试
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            发现真实的自己，了解独特的性格特征，发现属于您的性格密码。
            基于迈尔斯-布里格斯类型指标，为您提供专业的性格分析。
          </p>
          
          {/* CTA Button */}
          <div className="space-y-4">
            <button
              onClick={onStartTest}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-lg font-semibold rounded-2xl hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Play className="w-6 h-6 mr-3" />
              开始测试
            </button>
            
            {recentResults > 0 && (
              <div className="text-sm text-gray-500">
                您已完成过 {recentResults} 次测试
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 p-3 bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl text-purple-600">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MBTI Overview */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-16">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">什么是 MBTI？</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">四个基本维度</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium">E / I</span>
                  <span className="text-gray-600">外向 vs 内向</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium">S / N</span>
                  <span className="text-gray-600">感觉 vs 直觉</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="font-medium">T / F</span>
                  <span className="text-gray-600">思考 vs 情感</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="font-medium">J / P</span>
                  <span className="text-gray-600">判断 vs 感知</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">16种性格类型</h3>
              <p className="text-gray-600 leading-relaxed">
                通过四个维度的组合，MBTI理论识别出16种不同的性格类型。
                每种类型都有其独特的特征、优势和成长方向，
                帮助您更好地了解自己和他人。
              </p>
            </div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-6 text-white">
            <div className="flex items-center space-x-4 mb-4">
              <History className="w-8 h-8" />
              <h3 className="text-xl font-semibold">历史记录</h3>
            </div>
            <p className="mb-4 opacity-90">
              查看您之前的测试结果，跟踪性格分析的变化和成长。
            </p>
            <button
              onClick={onViewHistory}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-colors duration-200"
            >
              查看历史
            </button>
          </div>

          <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-6 text-white">
            <div className="flex items-center space-x-4 mb-4">
              <BookOpen className="w-8 h-8" />
              <h3 className="text-xl font-semibold">类型详解</h3>
            </div>
            <p className="mb-4 opacity-90">
              深入了解16种MBTI性格类型的详细特征、优势和发展建议。
            </p>
            <button
              onClick={onViewTypes}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-colors duration-200"
            >
              了解类型
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200">
          <p className="text-gray-500">
            基于迈尔斯-布里格斯类型指标 (MBTI) 理论 | 
            <span className="mx-2">•</span>
            专业性格分析工具
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;