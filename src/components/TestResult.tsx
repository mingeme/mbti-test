import React from 'react';
import { Share2, RotateCcw, Home, Download, BookOpen } from 'lucide-react';
import { TestResult, getMBTITypeInfo, formatDate, getDimensionDescription } from '../utils/mbtiUtils';

interface TestResultProps {
  result: TestResult;
  onRestart: () => void;
  onBackToHome: () => void;
  onViewTypes: () => void;
}

const TestResultComponent: React.FC<TestResultProps> = ({ 
  result, 
  onRestart, 
  onBackToHome, 
  onViewTypes 
}) => {
  const typeInfo = getMBTITypeInfo(result.type);

  const handleShare = async () => {
    const shareText = `我刚刚完成了MBTI性格测试，结果是${result.type} - ${typeInfo.name}！${typeInfo.description}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'MBTI性格测试结果',
          text: shareText,
          url: window.location.href
        });
      } catch (error) {
        console.log('分享取消');
      }
    } else {
      // 复制到剪贴板
      try {
        await navigator.clipboard.writeText(shareText);
        alert('结果已复制到剪贴板！');
      } catch (error) {
        console.log('复制失败');
      }
    }
  };

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 1000;
    
    if (ctx) {
      // 背景
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // 标题
      ctx.fillStyle = '#1f2937';
      ctx.font = 'bold 36px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('MBTI 性格测试结果', canvas.width / 2, 80);
      
      // 结果类型
      ctx.fillStyle = typeInfo.color;
      ctx.font = 'bold 48px Arial';
      ctx.fillText(result.type, canvas.width / 2, 160);
      
      // 类型名称
      ctx.fillStyle = '#374151';
      ctx.font = 'bold 28px Arial';
      ctx.fillText(typeInfo.name, canvas.width / 2, 220);
      
      // 描述
      ctx.font = '20px Arial';
      ctx.fillStyle = '#6b7280';
      const words = typeInfo.description.split('');
      let line = '';
      let y = 280;
      
      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i];
        const metrics = ctx.measureText(testLine);
        if (metrics.width > 700 && i > 0) {
          ctx.fillText(line, canvas.width / 2, y);
          line = words[i];
          y += 30;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, canvas.width / 2, y);
      
      // 测试日期
      ctx.font = '16px Arial';
      ctx.fillStyle = '#9ca3af';
      ctx.fillText(`测试日期: ${formatDate(result.timestamp)}`, canvas.width / 2, canvas.height - 50);
      
      // 下载
      const link = document.createElement('a');
      link.download = `MBTI结果_${result.type}_${new Date().toLocaleDateString()}.png`;
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">测试完成！</h1>
          <p className="text-gray-600">您的MBTI性格类型测试结果</p>
        </div>

        {/* Result Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          {/* Type Display */}
          <div className="text-center mb-8">
            <div 
              className="inline-block px-8 py-4 rounded-2xl text-white font-bold text-6xl mb-4"
              style={{ backgroundColor: typeInfo.color }}
            >
              {result.type}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{typeInfo.name}</h2>
            <p className="text-xl text-gray-600 mb-4">{typeInfo.nickname}</p>
            <p className="text-gray-700 leading-relaxed max-w-2xl mx-auto">
              {typeInfo.description}
            </p>
          </div>

          {/* Dimension Scores */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">性格维度分析</h3>
              
              {/* E/I */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-700">外向 (E) / 内向 (I)</span>
                  <span className="text-sm text-gray-600">
                    {result.percentages.E > result.percentages.I ? '外向' : '内向'} 
                    ({result.percentages.E > result.percentages.I ? result.percentages.E : result.percentages.I}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${result.percentages.E > result.percentages.I ? result.percentages.E : result.percentages.I}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {getDimensionDescription(
                    result.percentages.E > result.percentages.I ? 'E' : 'I',
                    result.percentages.E > result.percentages.I ? result.percentages.E : result.percentages.I
                  )}
                </p>
              </div>

              {/* S/N */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-700">感觉 (S) / 直觉 (N)</span>
                  <span className="text-sm text-gray-600">
                    {result.percentages.S > result.percentages.N ? '感觉' : '直觉'} 
                    ({result.percentages.S > result.percentages.N ? result.percentages.S : result.percentages.N}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${result.percentages.S > result.percentages.N ? result.percentages.S : result.percentages.N}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {getDimensionDescription(
                    result.percentages.S > result.percentages.N ? 'S' : 'N',
                    result.percentages.S > result.percentages.N ? result.percentages.S : result.percentages.N
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div></div> {/* Spacer for alignment */}
              
              {/* T/F */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-700">思考 (T) / 情感 (F)</span>
                  <span className="text-sm text-gray-600">
                    {result.percentages.T > result.percentages.F ? '思考' : '情感'} 
                    ({result.percentages.T > result.percentages.F ? result.percentages.T : result.percentages.F}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-red-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${result.percentages.T > result.percentages.F ? result.percentages.T : result.percentages.F}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {getDimensionDescription(
                    result.percentages.T > result.percentages.F ? 'T' : 'F',
                    result.percentages.T > result.percentages.F ? result.percentages.T : result.percentages.F
                  )}
                </p>
              </div>

              {/* J/P */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-700">判断 (J) / 感知 (P)</span>
                  <span className="text-sm text-gray-600">
                    {result.percentages.J > result.percentages.P ? '判断' : '感知'} 
                    ({result.percentages.J > result.percentages.P ? result.percentages.J : result.percentages.P}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${result.percentages.J > result.percentages.P ? result.percentages.J : result.percentages.P}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {getDimensionDescription(
                    result.percentages.J > result.percentages.P ? 'J' : 'P',
                    result.percentages.J > result.percentages.P ? result.percentages.J : result.percentages.P
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Strengths */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">主要优势</h3>
              <ul className="space-y-2">
                {typeInfo.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-gray-700">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Growth Areas */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">成长建议</h3>
              <ul className="space-y-2">
                {typeInfo.growth.map((growth, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-500 mr-2">→</span>
                    <span className="text-gray-700">{growth}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Test Date */}
          <div className="text-center mt-8 pt-6 border-t border-gray-200">
            <p className="text-gray-600">测试完成时间: {formatDate(result.timestamp)}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <button
            onClick={onRestart}
            className="flex items-center justify-center px-4 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            重新测试
          </button>

          <button
            onClick={handleShare}
            className="flex items-center justify-center px-4 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:from-green-600 hover:to-teal-600 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Share2 className="w-5 h-5 mr-2" />
            分享结果
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center justify-center px-4 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Download className="w-5 h-5 mr-2" />
            下载图片
          </button>

          <button
            onClick={onViewTypes}
            className="flex items-center justify-center px-4 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            了解类型
          </button>
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <button
            onClick={onBackToHome}
            className="flex items-center justify-center px-6 py-3 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors duration-200 mx-auto"
          >
            <Home className="w-5 h-5 mr-2" />
            返回首页
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestResultComponent;