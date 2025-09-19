import React from "react";

function UserCard({ user, tasks, onToggle, onDelete, onCancel }) {
  const progress =
    tasks.length === 0
      ? 0
      : (tasks.filter((t) => t.status === "done").length / tasks.length) * 100;

  return (
    <div
      style={{
        background: "white",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        width: "280px",
        textAlign: "center",
      }}
    >
      {/* photo */}
      <img
        src={user.avatar}
        alt={user.name}
        style={{ width: "80px", height: "80px", borderRadius: "50%" }}
      />
      <h3 style={{ margin: "10px 0" }}>{user.name}</h3>

      {/* progress bar */}
      <div
        style={{
          height: "8px",
          borderRadius: "6px",
          background: "#eee",
          overflow: "hidden",
          marginBottom: "15px",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "linear-gradient(90deg, #a855f7, #ec4899)",
          }}
        />
      </div>

      {/* tasks */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              textDecoration:
                task.status === "done" ? "line-through" : "none",
              color: task.status === "done" ? "#999" : "#000",
            }}
          >
            {task.text}
            <div style={{ display: "flex", gap: "5px" }}>
              {task.status === "pending" && (
                <button
                  onClick={() => onToggle(user.id, task.id)}
                  style={{
                    background: "#a855f7",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    padding: "4px 10px",
                    cursor: "pointer",
                  }}
                >
                  Fait
                </button>
              )}
              {task.status === "done" && (
                <button
                  onClick={() => onCancel(user.id, task.id)}
                  style={{
                    background: "gold",
                    border: "none",
                    borderRadius: "6px",
                    padding: "4px 10px",
                    cursor: "pointer",
                  }}
                >
                  Annuler
                </button>
              )}
              <button
                onClick={() => onDelete(user.id, task.id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "4px 10px",
                  cursor: "pointer",
                }}
              >
                Supprimer
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserCard;
