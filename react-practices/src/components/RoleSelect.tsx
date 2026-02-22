import type { ChangeEvent } from "react";

type RoleSelectProps = {
    role: string[];
    selectRole: string;
    onRoleChange: (newRole: string) => void;
};

function RoleSelect({ role, selectRole, onRoleChange }: RoleSelectProps) {
    function handleChange(e: ChangeEvent<HTMLSelectElement>) {
        onRoleChange(e.target.value);
    }

    return (
        <select
            value={selectRole}
            onChange={handleChange}
            style={{ padding: "8px", fontSize: "16px", margin: "10px" }}
        >
            {role.map((r) => (
                <option key={r} value={r}>
                    {r}
                </option>
            ))}
        </select>
    );
}

export default RoleSelect;