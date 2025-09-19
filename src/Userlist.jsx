function Userlist({ value, onChange }) {
  const users = ["Sofia", "Adam", "Yassine", "Meryem"];

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #ddd",
      }}
    >
      {users.map((user, index) => (
        <option key={index} value={user}>
          {user}
        </option>
      ))}
    </select>
  );
}

export default Userlist;
