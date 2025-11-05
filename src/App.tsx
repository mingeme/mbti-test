import React, { useState } from 'react';
import HomePage from './components/HomePage';
import TestQuestions from './components/TestQuestions';
import TestResult from './components/TestResult';
import HistoryPage from './components/HistoryPage';
import TypesPage from './components/TypesPage';
import { UserAnswer, TestResult as TestResultType, calculateMBTIResult, saveTestResult } from './utils/mbtiUtils';
import './App.css';

type AppState = 'home' | 'test' | 'result' | 'history' | 'types';

function App() {
  const [currentState, setCurrentState] = useState<AppState>('home');
  const [testAnswers, setTestAnswers] = useState<UserAnswer[]>([]);
  const [currentResult, setCurrentResult] = useState<TestResultType | null>(null);

  const handleStartTest = () => {
    setTestAnswers([]);
    setCurrentState('test');
  };

  const handleTestComplete = (answers: UserAnswer[]) => {
    const result = calculateMBTIResult(answers);
    saveTestResult(result);
    setCurrentResult(result);
    setCurrentState('result');
  };

  const handleViewResult = (result: TestResultType) => {
    setCurrentResult(result);
    setCurrentState('result');
  };

  const handleRestartTest = () => {
    setTestAnswers([]);
    setCurrentResult(null);
    setCurrentState('test');
  };

  const handleBackToHome = () => {
    setCurrentState('home');
  };

  const handleViewHistory = () => {
    setCurrentState('history');
  };

  const handleViewTypes = () => {
    setCurrentState('types');
  };

  const renderCurrentView = () => {
    switch (currentState) {
      case 'home':
        return (
          <HomePage
            onStartTest={handleStartTest}
            onViewHistory={handleViewHistory}
            onViewTypes={handleViewTypes}
          />
        );
      
      case 'test':
        return (
          <TestQuestions
            onComplete={handleTestComplete}
            onBack={handleBackToHome}
            existingAnswers={testAnswers}
          />
        );
      
      case 'result':
        return currentResult ? (
          <TestResult
            result={currentResult}
            onRestart={handleRestartTest}
            onBackToHome={handleBackToHome}
            onViewTypes={handleViewTypes}
          />
        ) : null;
      
      case 'history':
        return (
          <HistoryPage
            onBack={handleBackToHome}
            onViewResult={handleViewResult}
          />
        );
      
      case 'types':
        return (
          <TypesPage
            onBack={handleBackToHome}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="App">
      {renderCurrentView()}
    </div>
  );
}

export default App;