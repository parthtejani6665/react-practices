type User = {
  name: string;
  email: string;
  age: number;
};

type UserFormProps = {
  user: User;
  onChange: (name: string, value: string) => void;
};

function UserForm({ user, onChange }: UserFormProps) {
  return (
    <div>
      <h2>User Form</h2>

      <input
        type="text"
        placeholder="Name"
        value={user.name}
        onChange={(e) => onChange("name", e.target.value)}
      />

      <br />

      <input
        type="email"
        placeholder="Email"
        value={user.email}
        onChange={(e) => onChange("email", e.target.value)}
      />

      <br />

      <input
        type="number"
        placeholder="Age"
        value={user.age}
        onChange={(e) => onChange("age", e.target.value)}
      />
    </div>
  );
}

export default UserForm;
