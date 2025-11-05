import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { mbtiQuestions } from '../data/mbtiQuestions';
import { UserAnswer } from '../utils/mbtiUtils';

interface TestQuestionsProps {
  onComplete: (answers: UserAnswer[]) => void;
  onBack: () => void;
  existingAnswers?: UserAnswer[];
}

const TestQuestions: React.FC<TestQuestionsProps> = ({ onComplete, onBack, existingAnswers = [] }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>(existingAnswers);

  const question = mbtiQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / mbtiQuestions.length) * 100;

  const handleAnswerSelect = (optionIndex: number) => {
    const option = question.options[optionIndex];
    const newAnswer: UserAnswer = {
      questionId: question.id,
      selectedOption: optionIndex,
      dimension: option.dimension,
      value: option.value
    };

    const updatedAnswers = answers.filter(a => a.questionId !== question.id);
    updatedAnswers.push(newAnswer);
    setAnswers(updatedAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < mbtiQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      onComplete(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const currentAnswer = answers.find(a => a.questionId === question.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">MBTI 性格测试</h1>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-gray-600">
            问题 {currentQuestion + 1} / {mbtiQuestions.length}
          </p>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center leading-relaxed">
            {question.question}
          </h2>

          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                  currentAnswer?.selectedOption === index
                    ? 'border-purple-500 bg-purple-50 shadow-md'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-25'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
                    currentAnswer?.selectedOption === index
                      ? 'border-purple-500 bg-purple-500'
                      : 'border-gray-300'
                  }`}>
                    {currentAnswer?.selectedOption === index && (
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span className="text-gray-800 font-medium">{option.text}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={onBack}
            className="flex items-center px-6 py-3 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors duration-200"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            返回首页
          </button>

          <button
            onClick={handleNext}
            disabled={!currentAnswer}
            className={`flex items-center px-6 py-3 rounded-xl transition-all duration-200 ${
              currentAnswer
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {currentQuestion === mbtiQuestions.length - 1 ? '完成测试' : '下一题'}
            <ChevronRight className="w-5 h-5 ml-2" />
          </button>
        </div>

        {/* Question Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {mbtiQuestions.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentQuestion
                  ? 'bg-purple-500 scale-125'
                  : answers.find(a => a.questionId === mbtiQuestions[index].id)
                  ? 'bg-green-400'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestQuestions;