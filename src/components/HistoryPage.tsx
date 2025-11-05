import React, { useState, useEffect } from 'react';
import { ArrowLeft, Trash2, Eye, Calendar, TrendingUp } from 'lucide-react';
import { TestResult, getTestResults, clearTestResults, getMBTITypeInfo, formatDate } from '../utils/mbtiUtils';

interface HistoryPageProps {
  onBack: () => void;
  onViewResult: (result: TestResult) => void;
}

const HistoryPage: React.FC<HistoryPageProps> = ({ onBack, onViewResult }) => {
  const [results, setResults] = useState<TestResult[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const savedResults = getTestResults();
    setResults(savedResults);
  }, []);

  const handleDeleteAll = () => {
    clearTestResults();
    setResults([]);
    setShowDeleteConfirm(false);
  };

  const handleDeleteResult = (index: number) => {
    const updatedResults = results.filter((_, i) => i !== index);
    setResults(updatedResults);
    localStorage.setItem('mbti_test_results', JSON.stringify(updatedResults));
  };

  if (results.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-8">
            <button
              onClick={onBack}
              className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors duration-200 mr-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              返回
            </button>
            <h1 className="text-3xl font-bold text-gray-800">测试历史</h1>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">暂无测试记录</h2>
            <p className="text-gray-600 mb-8">
              您还没有完成过任何MBTI测试。开始您的第一次测试，发现真实的自己！
            </p>
            <button
              onClick={onBack}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
            >
              开始测试
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors duration-200 mr-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              返回
            </button>
            <h1 className="text-3xl font-bold text-gray-800">测试历史</h1>
          </div>
          
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="flex items-center px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors duration-200"
          >
            <Trash2 className="w-5 h-5 mr-2" />
            清空记录
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg mr-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-800">{results.length}</div>
                <div className="text-gray-600">总测试次数</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg mr-4">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-800">
                  {results.length > 0 ? formatDate(results[0].timestamp).split(' ')[0] : '-'}
                </div>
                <div className="text-gray-600">最近测试</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg mr-4">
                <Eye className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-800">
                  {new Set(results.map(r => r.type)).size}
                </div>
                <div className="text-gray-600">不同类型</div>
              </div>
            </div>
          </div>
        </div>

        {/* Results List */}
        <div className="space-y-6">
          {results.map((result, index) => {
            const typeInfo = getMBTITypeInfo(result.type);
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div 
                      className="w-20 h-20 rounded-xl flex items-center justify-center text-white font-bold text-2xl"
                      style={{ backgroundColor: typeInfo.color }}
                    >
                      {result.type}
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-1">
                        {typeInfo.name} ({result.type})
                      </h3>
                      <p className="text-gray-600 mb-2">{typeInfo.nickname}</p>
                      <p className="text-sm text-gray-500">
                        {formatDate(result.timestamp)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => onViewResult(result)}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
                    >
                      <Eye className="w-4 h-4 mr-2 inline" />
                      查看
                    </button>
                    
                    <button
                      onClick={() => handleDeleteResult(index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-sm text-gray-600">E/I</div>
                      <div className="font-medium">
                        {result.percentages.E > result.percentages.I ? 'E' : 'I'}
                        {result.percentages.E > result.percentages.I ? result.percentages.E : result.percentages.I}%
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-600">S/N</div>
                      <div className="font-medium">
                        {result.percentages.S > result.percentages.N ? 'S' : 'N'}
                        {result.percentages.S > result.percentages.N ? result.percentages.S : result.percentages.N}%
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-600">T/F</div>
                      <div className="font-medium">
                        {result.percentages.T > result.percentages.F ? 'T' : 'F'}
                        {result.percentages.T > result.percentages.F ? result.percentages.T : result.percentages.F}%
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-600">J/P</div>
                      <div className="font-medium">
                        {result.percentages.J > result.percentages.P ? 'J' : 'P'}
                        {result.percentages.J > result.percentages.P ? result.percentages.J : result.percentages.P}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md mx-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">确认删除</h3>
              <p className="text-gray-600 mb-6">
                确定要清空所有测试记录吗？此操作不可撤销。
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors duration-200"
                >
                  取消
                </button>
                <button
                  onClick={handleDeleteAll}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
                >
                  确认删除
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;