import { useState } from "react";
import AddRoutine from "./AddRoutine";
import UserCard from './UserCard'

function App() {
  const [routines, setRoutines] = useState([]);

  // إضافة روتين جديد
  const handleAdd = (routine, user) => {
    if (!routine.trim()) return; // ما نخليوش الروتين فارغ
    const newRoutine = { id: Date.now(), routine, user, status: "pending" };
    setRoutines([...routines, newRoutine]);
  };

  // حذف روتين
  const handleDelete = (id) => {
    setRoutines(routines.filter((r) => r.id !== id));
  };

  // تبديل حالة الروتين بين pending و done
  const handleToggle = (id) => {
    setRoutines(
      routines.map((r) =>
        r.id === id
          ? { ...r, status: r.status === "pending" ? "done" : "pending" }
          : r
      )
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
     <h1 style={{ 
    color: "#a855f7", 
    fontSize: "32px", 
    textAlign: "center", 
    marginBottom: "20px" 
}}>
 DailyHabits Tracker
</h1>

      <AddRoutine onAdd={handleAdd} />

      <div style={{ marginTop: "20px", display: "flex", flexWrap: "wrap", gap: "15px" }}>
        {routines.map((item) => (
          <UserCard
            key={item.id}
            user={{ id: item.id, name: item.user, avatar: "https://i.pravatar.cc/80" }}
            tasks={[{ id: item.id, text: item.routine, status: item.status }]}
            onToggle={() => handleToggle(item.id)}
            onCancel={() => handleToggle(item.id)}
            onDelete={() => handleDelete(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
