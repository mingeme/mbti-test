import React, { useState } from 'react';
import { ArrowLeft, Search, Users, Briefcase, TrendingUp, Heart } from 'lucide-react';
import { mbtiTypes } from '../data/mbtiTypes';

interface TypesPageProps {
  onBack: () => void;
}

const TypesPage: React.FC<TypesPageProps> = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const filteredTypes = Object.values(mbtiTypes).filter(type =>
    type.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    type.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    type.nickname.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedTypeInfo = selectedType ? mbtiTypes[selectedType] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors duration-200 mr-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回
          </button>
          <h1 className="text-3xl font-bold text-gray-800">MBTI 性格类型详解</h1>
        </div>

        {!selectedType ? (
          <>
            {/* Search */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="搜索性格类型..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Types Grid */}
            <div className="mb-6">
              <p className="text-center text-gray-600">
                共显示 {filteredTypes.length} 种MBTI性格类型
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTypes.map((type) => (
                <div
                  key={type.type}
                  onClick={() => setSelectedType(type.type)}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105"
                >
                  <div className="text-center">
                    <div 
                      className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4"
                      style={{ backgroundColor: type.color }}
                    >
                      {type.type}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{type.name}</h3>
                    <p className="text-gray-600 mb-3">{type.nickname}</p>
                    <p className="text-sm text-gray-500 line-clamp-3">{type.description}</p>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex flex-wrap gap-2">
                      {type.traits.slice(0, 3).map((trait, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredTypes.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">未找到匹配的类型</h3>
                <p className="text-gray-600">请尝试使用不同的关键词搜索</p>
              </div>
            )}
          </>
        ) : (
          /* Type Detail View */
          <div>
            {/* Back to Grid */}
            <div className="flex items-center mb-6">
              <button
                onClick={() => setSelectedType(null)}
                className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors duration-200 mr-4"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                返回类型列表
              </button>
            </div>

            {/* Type Header */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="text-center">
                <div 
                  className="w-32 h-32 rounded-3xl flex items-center justify-center text-white font-bold text-6xl mx-auto mb-6"
                  style={{ backgroundColor: selectedTypeInfo.color }}
                >
                  {selectedTypeInfo.type}
                </div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">{selectedTypeInfo.name}</h1>
                <p className="text-2xl text-gray-600 mb-4">{selectedTypeInfo.nickname}</p>
                <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                  {selectedTypeInfo.description}
                </p>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Traits */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                  <Users className="w-6 h-6 mr-2 text-purple-600" />
                  性格特征
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {selectedTypeInfo.traits.map((trait, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg text-center"
                    >
                      <span className="text-gray-800 font-medium">{trait}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                  <TrendingUp className="w-6 h-6 mr-2 text-green-600" />
                  主要优势
                </h2>
                <ul className="space-y-3">
                  {selectedTypeInfo.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1">✓</span>
                      <span className="text-gray-700">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Growth Areas */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                  <TrendingUp className="w-6 h-6 mr-2 text-blue-600" />
                  成长建议
                </h2>
                <ul className="space-y-3">
                  {selectedTypeInfo.growth.map((growth, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-blue-500 mr-3 mt-1">→</span>
                      <span className="text-gray-700">{growth}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Careers */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                  <Briefcase className="w-6 h-6 mr-2 text-orange-600" />
                  适合职业
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {selectedTypeInfo.careers.map((career, index) => (
                    <div
                      key={index}
                      className="p-2 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg text-center"
                    >
                      <span className="text-gray-800 text-sm font-medium">{career}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Relationships */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <Heart className="w-6 h-6 mr-2 text-pink-600" />
                人际关系
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {selectedTypeInfo.relationships}
              </p>
            </div>

            {/* Famous People */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">著名代表人物</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {selectedTypeInfo.famousPeople.map((person, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl text-center"
                  >
                    <span className="text-gray-800 font-medium">{person}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TypesPage;