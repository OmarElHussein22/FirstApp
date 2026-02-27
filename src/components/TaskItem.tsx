import type { Task } from "../Task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void; // "Pipe" for ID (number)
  onDelete: (id: number) => void; // "Pipe" for ID (number)
}

const TaskItem = ({ task, onToggle, onDelete }: TaskItemProps) => {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "8px",
      }}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)} // Sends ID back to App
      />
      <span
        style={{
          //The Text (Styling)
          //textDecoration: task.completed ? 'line-through' : 'none': This is a ternary operator.
          //If completed is true
          // draw a line through the text.
          //If completed is false
          // leave it normal.
          textDecoration: task.completed ? "line-through" : "none",
          flexGrow: 1,
        }}
      >
        {task.title}
        <br />
        <small style={{ color: "gray", fontSize: "0.7em" }}>
          Added: {task.Created_at}
        </small>
      </span>
      <button onClick={() => onDelete(task.id)} style={{ color: "red" }}>
        Delete
      </button>
    </li>
  );
};

export default TaskItem;
