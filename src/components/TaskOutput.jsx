import TaskInput from "./TaskInput" // TaskInput component to add tasks
function TaskOutput({ tasks, onDeleteTask }) { // TaskOutput component to display tasks
    return (
        <div>
            <h2>Task Output</h2>
            <ul>
                {tasks.map(task => ( // Map through the tasks array and render each task
                    <li key={task.id}>
                        {task.text}
                        <button onClick={() => onDeleteTask(task.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TaskOutput;