import React, { useState } from "react";
import quizData from "./data/quizData";
import TopicCard from "./components/TopicCard";
import "./App.css";

export default function App() {
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const selectedTopic = quizData.find((topic) => topic.id === selectedTopicId);
  const question = selectedTopic?.questions[currentQuestionIndex];

  function handleTopicSelect(topicId) {
    setSelectedTopicId(topicId);
    setCurrentQuestionIndex(0);
    setSelectedAnswerIndex(null);
    setScore(0);
    setShowScore(false);
  }

  function handleAnswerSelect(idx) {
    if (selectedAnswerIndex !== null) return;
    setSelectedAnswerIndex(idx);

    if (idx === question.answer) {
      setScore((prev) => prev + 1);
    }
  }

  function handleSkip() {
    if (selectedAnswerIndex !== null) return;
    setSelectedAnswerIndex(-1); // -1 means skipped/incorrect
  }

  function handleNext() {
    if (selectedAnswerIndex === null) return;
    if (currentQuestionIndex + 1 < selectedTopic.questions.length) {
      setCurrentQuestionIndex((i) => i + 1);
      setSelectedAnswerIndex(null);
    } else {
      setShowScore(true);
    }
  }

  function handleExit() {
    setSelectedTopicId(null);
    setShowScore(false);
    setSelectedAnswerIndex(null);
    setScore(0);
    setCurrentQuestionIndex(0);
  }

  function getEmojiForScore() {
    const percentage = (score / selectedTopic.questions.length) * 100;
    if (percentage === 100) return "🌟🌟🌟 Perfect Score! 🌟🌟🌟";
    if (percentage >= 80) return "🎉 Great job! 🎉";
    if (percentage >= 50) return "🙂 Not bad! Keep practicing!";
    return "😢 Better luck next time!";
  }

  return (
    <div className="app-container">
      {!selectedTopic ? (
        <>
          <h1 className="app-title">Welcome to QuizVerse</h1>
          <p className="app-subtitle">Select a quiz topic to start</p>
          <div className="topic-list">
            {quizData.map((topic) => (
              <TopicCard key={topic.id} topic={topic} onSelect={handleTopicSelect} />
            ))}
          </div>
        </>
      ) : (
        <div className="quiz-container">
          {!showScore ? (
            <>
              <div className="quiz-header">
                <h2>{selectedTopic.title} Quiz</h2>
                <p>
                  Question {currentQuestionIndex + 1} of {selectedTopic.questions.length}
                </p>
                <progress
                  className="progress-bar"
                  max={selectedTopic.questions.length}
                  value={currentQuestionIndex + (selectedAnswerIndex !== null ? 1 : 0)}
                />
              </div>
              <div className="question">{question.question}</div>
              <div className="options">
                {question.options.map((option, idx) => {
                  let className = "option-btn";
                  if (selectedAnswerIndex !== null) {
                    if (idx === question.answer) className += " correct";
                    else if (idx === selectedAnswerIndex) className += " incorrect";
                    else className += " disabled";
                  }
                  return (
                    <button
                      key={idx}
                      className={className}
                      disabled={selectedAnswerIndex !== null}
                      onClick={() => handleAnswerSelect(idx)}
                      aria-label={`Answer option ${idx + 1}: ${option}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {selectedAnswerIndex !== null && (
                <p className="explanation">{question.explanation}</p>
              )}

              <div className="quiz-controls">
                <button
                  onClick={handleSkip}
                  disabled={selectedAnswerIndex !== null}
                  className="btn skip-btn"
                >
                  Skip ❌
                </button>
                <button
                  onClick={handleNext}
                  disabled={selectedAnswerIndex === null}
                  className="btn next-btn"
                >
                  {currentQuestionIndex + 1 === selectedTopic.questions.length
                    ? "Finish"
                    : "Next"}
                </button>
                <button onClick={handleExit} className="btn exit-btn">
                  Exit 🚪
                </button>
              </div>
            </>
          ) : (
            <div className="score-container">
              <h2>Your Score: {score} / {selectedTopic.questions.length}</h2>
              <p className="emoji-message">{getEmojiForScore()}</p>
              <button onClick={handleExit} className="btn exit-btn">
                Back to Topics
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
