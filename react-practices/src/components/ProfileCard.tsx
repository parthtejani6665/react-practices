type ProfileProps = {
  name: string;
  role: string;
  experience: number;
  isAvailable: boolean;
};

function ProfileCard(props: ProfileProps) {
  return (
    <div style={{ border: "5px solid white", padding: "12px", margin: "10px" }}>
      <h2>Name: {props.name}</h2>
      <p>Role: {props.role}</p>
      <p>Experience: {props.experience} years</p>
      <p>
        Available: {props.isAvailable ? "Yes" : "No"}
      </p>
    </div>
  );
}

export default ProfileCard;
