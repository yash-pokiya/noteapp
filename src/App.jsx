import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [tasks, setTasks] = useState([]);

  function submitNote(e) {
    e.preventDefault();
    
    // Prevent empty submissions with trim()
    if (!title.trim() || !notes.trim()) {
      alert("Must Enter both Fields..!");
      return;
    }

    // Safely update state without mutating the existing array
    setTasks([...tasks, { heading: title, list: notes }]);
    setTitle("");
    setNotes("");
  }

  return (
    <section className="flex flex-col lg:flex-row min-h-screen font-sans bg-gray-50">
      
      {/* --- Left Column: Submit Form UI --- */}
      <div className="lg:w-1/3 w-full bg-teal-800 p-6 flex items-center justify-center min-h-[40vh] lg:min-h-screen shadow-xl z-10">
        <form
          className="bg-white max-w-md w-full rounded-2xl p-8 flex flex-col shadow-2xl"
          onSubmit={submitNote}
        >
          <h1 className="text-3xl text-teal-900 mb-6 font-extrabold text-center">
            Add Task
          </h1>
          
          <div className="mb-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border-2 border-gray-200 focus:border-teal-500 rounded-lg text-lg px-4 py-3 outline-none transition"
              placeholder="Task Heading"
            />
          </div>
          
          <div className="mb-6">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
              placeholder="Task Notes..."
              className="w-full border-2 border-gray-200 focus:border-teal-500 rounded-lg text-lg px-4 py-3 outline-none transition resize-none"
            ></textarea>
          </div>
          
          <button
            type="submit"
            className="w-full py-3 text-white font-bold rounded-lg bg-teal-600 hover:bg-teal-500 active:bg-teal-700 transition shadow-md"
          >
            + Add Task
          </button>
        </form>
      </div>

      {/* --- Right Column: Rendered Notes --- */}
      <div className="lg:w-2/3 w-full p-8 lg:p-12 bg-gray-100 flex-1">
        {tasks.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-400 text-xl font-medium min-h-[30vh]">
            No tasks added yet. Start typing!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-4">
            {tasks.map((task, index) => (
              <div
                key={index}
                className="relative bg-orange-100 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 pt-10 break-words flex flex-col h-full"
              >
                {/* Pin Image */}
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                  <img
                    src="https://res.cloudinary.com/dsncsvgfm/image/upload/pngimg.com_-_pin_PNG76_nttclm.png"
                    className="h-14 w-14 drop-shadow-md"
                    alt="pin"
                  />
                </div>

                {/* Note Content */}
                <div className="flex items-baseline gap-2 mb-3 border-b border-orange-200 pb-2">
                  <span className="text-xl font-bold text-orange-800">
                    #{index + 1}
                  </span>
                  <h2 className="text-2xl font-bold text-gray-800 leading-tight">
                    {task.heading}
                  </h2>
                </div>
                
                <p className="text-gray-700 text-lg whitespace-pre-wrap flex-grow">
                  {task.list}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
      
    </section>
  );
};

export default App;