import React from "react";
import { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [title, setTitle] = useState("");
  const [taskdetail, setTaskdetail] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    // y ab hm task k andr ek variable bnaya
    const copyTask = [...task];
    //or copytask k andr hi data ko push krdia
    copyTask.push({ title, taskdetail });
    // or fr jo settask ka hmne varible tha jisme list of task thi uske andr task ko dal dia copy ko new data se replace krdia
    setTask(copyTask);
    setTitle("");
    setTaskdetail("");
  };

  //Delete Note
  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);

    setTask(copyTask);
  };

  return (
    <div className="h-screen bg-black lg:flex  text-white ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex lg:w-1/2 items-start gap-4  p-10  flex-col "
      >
        <h1 className="text-4xl font-bold">Add Notes</h1>
        {/* 1st input for Heading */}
        <input
          type="text"
          placeholder="Enter Task Heading"
          className="px-5 w-full  font-medium outline-none  py-2 border-2 rounded "
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        {/* Detailed Vala Input */}
        <textarea
          type="text"
          placeholder="Enter Task Details"
          className="px-5 w-full font-medium outline-none py-2 h-30 border-2 rounded"
          value={taskdetail}
          onChange={(e) => {
            setTaskdetail(e.target.value);
          }}
        />

        <button className="active:bg-gray-200 w-full font-medium bg-white outline-none  text-black px-5 py-2 rounded">
          Add Notes
        </button>

        {/* <img className="rotate-y-180 h-52" src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png" alt="" /> */}
      </form>
      <div className=" lg:w-1/2 lg:border-l-2  p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex items-start justify-start  flex-wrap gap-5 mt-5 h-[90%] overflow-auto ">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex justify-between flex-col items-start relative h-52 w-40 rounded-2xl pt-9 pb-4 px-4 text-black bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]"
              >
                {/* <h2 className="absolute top-6 right-2 p-1 bg-red-500 rounded-full"><X strokeWidth={2.75} /></h2> */}
                <div>
                  <h3 className="leading-tight text-lg font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-tight font-medium text-gray-500">
                    {elem.taskdetail}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white"
                >
                  Delete
                </button>
              </div>
            );
          })}
          {/* <div className="h-52 w-40 rounded-2xl bg-white"></div>
          <div className="h-52 w-40 rounded-2xl bg-white"></div> */}
        </div>
      </div>
    </div>
  );
};

export default App;
