import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import FilterButtons from "./components/FilterButtons";
import { useState } from "react";
import type { FilterStatus, Task } from "./Task";

const App = () => {
  /* 
    1. THE DATABASE (STATE)
    'tasks' is our source of truth. We use the <Task[]> generic 
    so TypeScript knows this array only holds our specific Task objects.
  */
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterStatus>("All");

  /* 
    2. THE "ADD" ENGINE
    This function creates the new object. 
    We pass this function DOWN to the AddTaskForm component.
  */
  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(), // Unique ID based on time
      title,
      completed: false,
      Created_at: new Date().toLocaleString(), // Human-readable timestamp
    };
    // We use the spread operator [...] to create a BRAND NEW array.
    // React only re-renders if it sees a new array reference.
    setTasks([...tasks, newTask]);
  };

  /* 
    3. THE "TOGGLE" ENGINE
    We loop through every task. If the ID matches, we flip 'completed'.
    { ...t } copies the existing task properties before changing one.
  */
  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  /* 
    4. THE "DELETE" ENGINE
    Filter creates a new array containing ONLY the tasks that 
    DO NOT match the ID we want to remove.
  */
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  /* 
    5. THE "VIEW" LOGIC (DERIVED STATE)
    We don't need a separate state for filtered tasks. 
    We calculate it every time the component renders based on 'filter'.
  */
  const filteredTasks = tasks.filter((t) => {
    if (filter === "Active") return !t.completed;
    if (filter === "Completed") return t.completed;
    return true; // 'All'
  });

  /* 
    6. THE ASSEMBLY LINE (UI)
    We plug our small components in and give them their "Pipes" (Props).
  */
  return (
    <div style={{ padding: "30px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>Task Manager</h1>

      <AddTaskForm onAdd={addTask} />
      <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />

      <p style={{ marginTop: "20px", color: "gray" }}>
        Total tasks: {tasks.length} | Active:{" "}
        {tasks.filter((t) => !t.completed).length}
      </p>
    </div>
  );
};

export default App;
