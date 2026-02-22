import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
// import './App.css';
// import ProfileCard from './components/ProfileCard';
// import ClickButton from './components/ClickButton';
// import RoleSelect from './components/RoleSelect';
// import UserForm from "./components/UserForm";
// import MessageBox  from './components/MessageBox';
// import Profile  from './components/Profile';
// import FocusInput from './components/FocuInput';
import ProductList from './components/ProductList';
import TodoItem from './components/TodoItem';
import ReducerCounter from './components/ReducerCounter';
import Child from './components/Child';

// interface User {
//   name: string;
//   email: string;
//   age: number;
// }

function slowCalculation(num: number) {
  console.log("Calculating...");
  for (let i = 0; i < 1_000_000_000; i++) {}
  return num * 2;
}

function App() {

  // const [clickCount, setClickCount] = useState(0);
  // const [role, setRole] = useState<string>("");
  // const roles = ["Frontend", "Backend", "Fullstack"];

  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  // const [showMessage, setShowMessage] = useState(false);

  const [count, setCount] = useState<number>(0);
  // useEffect(() => {
  //   console.log("Count Changed to: ", count);
  // })

  // const [User, setUsers] = useState<{name: string}>({name: "Parth Tejani"});
  // const [hobby, setHobby] = useState<string[]>(["Gaming", "Traveling"]);


  // function increas(newValue: number) {
  //   setClickCount(newValue);
  // }
  // function handleRoleChange(newRole: string) {
  //   setRole(newRole);
  // }
  // const [user, setUser] = useState<User>({
  //   name: "",
  //   email: "",
  //   age: 0,
  // });

  // function handleUserChange(field: string, value: string) {
  //   setUser((prevUser) => ({
  //     ...prevUser,
  //     [field]: field === "age" ? Number(value) : value,
  //   }));
  // }


  // // 1. Create a typed ref for an HTML Input element
  // // Initializing with null is mandatory for TypeScript/React DOM refs
  // const inputRef = useRef<HTMLInputElement>(null);

  // const handleClick = () => {
  //   // 2. Use optional chaining (?.) because 'current' is null until the component mounts
  //   if (inputRef.current) {
  //     console.log(inputRef);
  //     inputRef.current.focus();
  //     inputRef.current.style.borderColor = 'blue';
  //     inputRef.current.placeholder = "Enter Your Name";
  //     inputRef.current.style.color = 'pink';
  //     inputRef.current.value = "Parth Tejani"

  //     inputRef.current.scrollIntoView({
  //       behavior: 'smooth',
  //       block: 'start'
  //     });
  //   }
  // };
  // const toggleHandler = () => {
  //   if (inputRef.current) {
  //   if (inputRef.current.style.display!='null') {
  //     inputRef.current.style.display='null';
  //   } else {
  //     inputRef.current.style.display='inline';
  //   }
  // }
  // }
  
  const [counts, setCounts] = useState(1);
  const [dark, setDark] = useState(false);

  const doubled = useMemo(() => {
    return slowCalculation(count);
  }, [count]);;

  const [todos, setTodos] = useState<string[]>([
    "Learn React",
    "Learn TypeScript",
    "Learn Hooks",
  ]);
  const [coun, setCoun] = useState(0);

  console.log("🟢 App rendered");

  const deleteTodo = useCallback((index: number) => {
    setTodos((prev) => prev.filter((_, i) => i !== index));
  }, []);

  return (
    <div style={{ background: dark ? "#222" : "#fff", color: dark ? "#fff" : "#000" }}>

      {/* <button onClick={handleClick}>
        press
      </button> */}

      {/* <h2>Employees Profiles</h2>
      <ProfileCard
        name="Parth Tejani"
        role="Web Developer"
        experience={1}
        isAvailable={true}
      /> */}

      {/* <h2>Props & Types event</h2>
      <ClickButton
        lable="Click Me"
        count={clickCount}
        onButtonClick={increas}
      />
      <h2>Select event example</h2>
      <RoleSelect
        role={roles}
        selectRole={role}
        onRoleChange={handleRoleChange}
      /> */}

      {/* <h1>App Component</h1>
      <UserForm user={user} onChange={handleUserChange} />
      <hr />
      <h3>Preview (State in App)</h3>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Age:</b> {user.age}</p>
      <h2>Message Box Example</h2>
      <MessageBox message="No leave in this month." type={true} />
      <MessageBox message="Come office with lunch box." type={false} /> */}

    {/* <h2>Conditional Rendering Example</h2>
      {isLoggedIn ? (
        <h2>Welcome back, User!</h2>
      ) : (
        <h2>Please log in</h2>
      )}

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button> */}

      

      {/* <h2>Conditional Rendering with State</h2>
      {showMessage && <p>Hello! You can see me now 👋</p>}

      <button onClick={() => setShowMessage(!showMessage)}>
        {showMessage ? "Hide Message" : "Show Message"}
      </button>

      <p>Count: {count}</p>
      <button onClick={() => setCount(count+1)}>
        Increas
      </button>
      <button onClick={() => setCount(count-1)}>
        Decreas
      </button> */}

      {/* <h2>UseEffect with object and Array</h2>
      <Profile user={User} hobby={hobby} />

      <button onClick={() => setUsers({ name: "Parth Patel" })}>
        Change To New User
      </button>

      <button style={{marginLeft: "10px"}} onClick={() => setHobby([...hobby, "New Hobby"])}>
        Add New Hobby
      </button> */}

      {/* <FocusInput label="User Name" ref={inputRef} />
      <button 
        onClick={handleClick}
        style={{ marginTop: '10px', cursor: 'pointer', padding: '10px 20px' }}
      >
        Click to Focus Input
      </button>
      <button onClick={toggleHandler}>Toggle</button> */}

      <ProductList />

      <h2>Result: {doubled}</h2>
      <button onClick={() => setCounts(counts + 1)}>
        Increase Count
      </button>
      <button onClick={() => setDark(!dark)}>
        Toggle Theme
      </button>

      <h2>Todo List</h2>
      <button onClick={() => setCoun(coun + 1)}>
        Increase Count (Unrelated State)
      </button>
        {todos.map((todo, index) => (
          <TodoItem
            key={todo}
            text={todo}
            onDelete={() => deleteTodo(index)}
          />
        ))}

      <ReducerCounter />

      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>
      <Child name="Parth" />

    </div>
  );
}

export default App
