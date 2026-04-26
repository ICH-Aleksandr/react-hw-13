import Filter from "./components/filter";
import UserList from "./components/userList";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1>User List</h1>
      <Filter />
      <UserList />
    </div>
  );
}
