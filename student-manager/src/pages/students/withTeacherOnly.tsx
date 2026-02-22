import type { ComponentType } from "react";
import { useUserRole } from "./UserContext";

function withTeacherOnly<P extends object>(WrappedComponent: ComponentType<P>) {
  return function TeacherOnly(props: P) {
    const role = useUserRole();

    console.log("Current role in HOC:", role);
    if (role !== "teacher") {
      return null;
    }

    return <WrappedComponent {...props} />;
  };
}

export default withTeacherOnly;
