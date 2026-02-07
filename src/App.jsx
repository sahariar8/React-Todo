import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [todoTitle, setTodoTitle] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [currentFilter, setCurrentFilter] = useState("all");

  const submitHandler = async (e) => {
    e.preventDefault();
    if (todoTitle.trim() === "") return alert("Todo title cannot be empty");

    const newTodo = {
      title: todoTitle,
      completed: false,
    };

    const data = await fetch("http://localhost:3000/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newTodo),
    });
    getData();

    setTodoTitle("");
  };

  const getData = async () => {
    try {
      let url = "http://localhost:3000/todos";
      if (currentFilter === "completed") url += "?completed=true";
      if (currentFilter === "pending") url += "?completed=false";

      const res = await fetch(url);
      const data = await res.json();
      setTodoList(data);

    } catch (error) {
      console.log(error.message);
    }
  };

  const deleteHandler = async (id) => {
    await fetch(`http://localhost:3000/todos/${id}`, {
      method: "DELETE",
    });
    getData();
  };

  const checkHander = async (id) => {
    const currentTodo = todoList.find((todo) => todo.id === id);
    await fetch(`http://localhost:3000/todos/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: !currentTodo.completed }),
    });
    getData();
  };

  useEffect(() => {
    getData();
  }, [currentFilter]);

  return (
    <div className="mx-auto p-2">
      <div className="bg-gray-900 border border-gray-800 rounded-lg shadow-[0_0_40px_rgba(0,255,200,0.05)] overflow-hidden">
        {/* Header */}
        <div className="border-b border-gray-800 px-6 py-1">
          <h1 className="text-[22px] font-semibold text-white text-center my-3 mx-2 py-2 px-2">
            Todos
          </h1>
        </div>

        {/* Form */}
        <form onSubmit={submitHandler} className="px-6 py-2">
          <label className="block text-gray-400 text-[11px] font-mono uppercase tracking-[2px] mb-4 mx-2 py-1 px-1">
            Task Create
          </label>
          <input
            className="w-full bg-[#0d1117] border border-gray-700 rounded-md my-2 mx-0 py-3 px-4 text-gray-100 text-sm font-mono outline-none transition-colors focus:border-emerald-500"
            type="text"
            placeholder="e.g. Create Your First Todo"
            value={todoTitle}
            onChange={(e) => setTodoTitle(e.target.value)}
          />
          <button
            className="mt-6 mb-2 mx-0 py-3 px-8 bg-emerald-500 text-black border-none rounded-md font-bold text-sm tracking-[1px] cursor-pointer transition-colors hover:bg-emerald-400"
            type="submit"
          >
            CREATE TODO
          </button>
        </form>

        <div className="px-5">
          <select
            value={currentFilter}
            onChange={(e) => setCurrentFilter(e.target.value)}
            className="w-full bg-[#0d1117] border border-gray-700 rounded-md my-2 mx-0 py-3 px-4 text-gray-100 text-sm font-mono outline-none transition-colors focus:border-emerald-500"
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        {/* Todo List */}
        <div className="px-6 py-4">
          <div className="text-gray-400 text-sm italic text-center py-2">
            <h1 className="pb-4 text-2xl font-bold text-green-400">
              Todo List
            </h1>
            {todoList.length > 0
              ? todoList.map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-center gap-3 border border-gray-700 rounded-md p-4 mb-3"
                  >
                    <input
                      className="text-sm text-gray-400"
                      type="checkbox"
                      checked={todo.completed}
                      onClick={() => checkHander(todo.id)}
                      readOnly
                    />
                    <h2 className="text-lg font-semibold text-white">
                      {todo.title}
                    </h2>
                    <button
                      className="ml-auto text-red-500 hover:text-red-400 bg-black rounded-md px-2 py-1 text-xs"
                      onClick={() => deleteHandler(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))
              : "No todos found. Please add some todos."}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
