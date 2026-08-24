interface Props {
  users: string[];
  currentUser: string;
}

export default function UserList({ users, currentUser }: Props) {
  return (
    <div className="user-list">
      <h3>Online — {users.length}</h3>
      <ul>
        {users.map((u) => (
          <li key={u}>
            <span className="avatar">{u.slice(0, 1).toUpperCase()}</span>
            <span className="user-name">
              {u}
              {u === currentUser && <em> (you)</em>}
            </span>
            <span className="presence-dot" />
          </li>
        ))}
      </ul>
    </div>
  );
}
