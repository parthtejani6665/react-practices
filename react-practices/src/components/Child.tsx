import React from "react";

type ChildProps = {
  name: string;
};

function Child({ name }: ChildProps) {
  console.log("🔴 Child rendered");

  return <h3>Hello {name}</h3>;
}

export default React.memo(Child);
