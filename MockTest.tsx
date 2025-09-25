
import React, { useState, useEffect } from 'react';
import type { Test, Question } from '../types';
import Card from '../components/Card';
import Modal from '../components/Modal';

const mockTests: Test[] = [
    {
        id: 'react-basics',
        title: 'React Basics',
        description: 'Test your foundational knowledge of React.',
        questions: [
            { id: 1, text: 'What is JSX?', options: ['A JavaScript syntax extension', 'A CSS preprocessor', 'A database query language', 'A React component'], correctAnswer: 'A JavaScript syntax extension' },
            { id: 2, text: 'How do you pass data to a component from its parent?', options: ['State', 'Props', 'Services', 'Context'], correctAnswer: 'Props' },
            { id: 3, text: 'What hook is used to manage state in a functional component?', options: ['useEffect', 'useContext', 'useState', 'useReducer'], correctAnswer: 'useState' },
        ],
    },
    {
        id: 'ts-fundamentals',
        title: 'TypeScript Fundamentals',
        description: 'Check your understanding of TypeScript essentials.',
        questions: [
            { id: 1, text: 'Which of the following is a basic type in TypeScript?', options: ['String', 'Number', 'Boolean', 'All of the above'], correctAnswer: 'All of the above' },
            { id: 2, text: 'How do you define an interface in TypeScript?', options: ['interface MyInterface {}', 'class MyInterface {}', 'type MyInterface = {};', 'function MyInterface() {}'], correctAnswer: 'interface MyInterface {}' },
        ],
    },
];

const MockTest: React.FC = () => {
    const [selectedTest, setSelectedTest] = useState<Test | null>(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
    const [showResults, setShowResults] = useState(false);
    const [score, setScore] = useState(0);

    const handleSelectTest = (test: Test) => {
        setSelectedTest(test);
        setCurrentQuestionIndex(0);
        setUserAnswers({});
        setShowResults(false);
        setScore(0);
    };

    const handleAnswer = (questionId: number, answer: string) => {
        setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
    };

    const handleNext = () => {
        if (selectedTest && currentQuestionIndex < selectedTest.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };
    
    const handlePrev = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };

    const handleSubmit = () => {
        if (!selectedTest) return;
        let correctAnswers = 0;
        selectedTest.questions.forEach(q => {
            if (userAnswers[q.id] === q.correctAnswer) {
                correctAnswers++;
            }
        });
        setScore((correctAnswers / selectedTest.questions.length) * 100);
        setShowResults(true);
    };

    const resetTest = () => {
        setSelectedTest(null);
    };

    if (!selectedTest) {
        return (
            <div>
                <h2 className="text-2xl font-bold mb-6">Available Mock Tests</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mockTests.map(test => (
                        <Card key={test.id} className="p-6 flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-sky-600 dark:text-sky-400">{test.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 mt-2">{test.description}</p>
                            </div>
                            <button onClick={() => handleSelectTest(test)} className="mt-4 bg-sky-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors">
                                Start Test
                            </button>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }
    
    const currentQuestion = selectedTest.questions[currentQuestionIndex];

    return (
        <div className="max-w-4xl mx-auto">
            <button onClick={resetTest} className="mb-4 font-semibold text-sky-600 dark:text-sky-400 hover:underline">
                &larr; Back to Tests
            </button>
            <Card className="p-8">
                <h2 className="text-2xl font-bold mb-2">{selectedTest.title}</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-6">Question {currentQuestionIndex + 1} of {selectedTest.questions.length}</p>

                <div className="mb-6">
                    <p className="text-lg font-semibold mb-4">{currentQuestion.text}</p>
                    <div className="space-y-3">
                        {currentQuestion.options.map(option => (
                            <label key={option} className={`block p-4 rounded-lg border-2 cursor-pointer transition-all ${userAnswers[currentQuestion.id] === option ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/50' : 'border-slate-300 dark:border-slate-600 hover:border-sky-400'}`}>
                                <input
                                    type="radio"
                                    name={`question-${currentQuestion.id}`}
                                    value={option}
                                    checked={userAnswers[currentQuestion.id] === option}
                                    onChange={() => handleAnswer(currentQuestion.id, option)}
                                    className="hidden"
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <button onClick={handlePrev} disabled={currentQuestionIndex === 0} className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed">
                        Previous
                    </button>
                    {currentQuestionIndex < selectedTest.questions.length - 1 ? (
                        <button onClick={handleNext} className="bg-sky-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-600">
                            Next
                        </button>
                    ) : (
                        <button onClick={handleSubmit} className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600">
                            Submit
                        </button>
                    )}
                </div>
            </Card>

            <Modal isOpen={showResults} onClose={() => setShowResults(false)} title="Test Results">
                <div className="text-center">
                    <h3 className="text-2xl font-bold mb-4">Your Score: {score.toFixed(2)}%</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">You answered {score/100 * selectedTest.questions.length} out of {selectedTest.questions.length} questions correctly.</p>
                    <button onClick={() => {setShowResults(false); resetTest();}} className="bg-sky-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-600">
                        Close
                    </button>
                </div>
            </Modal>
        </div>
    );
};

export default MockTest;
