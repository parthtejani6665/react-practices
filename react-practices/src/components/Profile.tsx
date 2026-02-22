import { useEffect } from "react";

type User = {
    name: string;
}

type ProfileProps = {
    user: User;
    hobby: string[];
}

function Profile ( { user, hobby }: ProfileProps) {

    useEffect(() => {
        console.log("Profile Updated:");
        console.log("User Name:", user);
        console.log("Hobbies:", hobby);
    }, [user, hobby]);

    return (
        <div>
            <h3>User: {user.name}</h3>
            <h4>Hobbies:</h4>
                {hobby.map((h, index) => (
                    <li key={index}>{h}</li>
                ))}
        </div>
    );
}

export default Profile;