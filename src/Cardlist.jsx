import Usercard from "./Usercard";

export default function Cardlist({ users = [] }) {
  return (
    <div className="flex gap-4 flex-wrap">
      {users.map((user) => (
        <Usercard
          key={user.id}
          name={user.name}
          photo={user.photo}
          initialTasks={user.routine || []}
        />
      ))}
    </div>
  );
}
