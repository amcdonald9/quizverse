import React from "react";

export default function TopicCard({ topic, onSelect }) {
  return (
    <div
      onClick={() => onSelect(topic.id)}
      style={{
        backgroundColor: topic.color,
        color: "white",
        cursor: "pointer",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        transition: "transform 0.2s",
        userSelect: "none",
        minWidth: "200px",
        maxWidth: "260px",
        margin: "10px",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      aria-label={`Select quiz topic: ${topic.title}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect(topic.id);
      }}
    >
      <h2 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>{topic.title}</h2>
      <p style={{ fontSize: "1rem" }}>
        {topic.questions.length} questions
      </p>
    </div>
  );
}
