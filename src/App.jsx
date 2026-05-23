import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const cpyTask = [...task]
    cpyTask.push({ title, details })
    setTask(cpyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const cpyTask = [...task]
    cpyTask.splice(idx, 1)
    setTask(cpyTask)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-950 text-white p-5 lg:p-10">

      <div className="max-w-7xl mx-auto lg:flex gap-8">

        {/* Left Side */}
        <div className="lg:w-[35%] backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

          <h1 className="text-4xl font-bold mb-2">
            📝 Add Notes
          </h1>

          <p className="text-gray-300 mb-8">
            Capture your ideas instantly
          </p>

          <form
            onSubmit={(e) => submitHandler(e)}
            className="flex flex-col gap-5"
          >
            <input
              type="text"
              placeholder="Enter note title"
              className="w-full px-5 py-3 rounded-xl bg-black/30 border border-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Write details..."
              className="w-full h-40 px-5 py-3 rounded-xl bg-black/30 border border-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 outline-none resize-none transition-all"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />

            <button className="bg-gradient-to-r from-purple-600 to-pink-500 py-3 rounded-xl font-semibold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-lg">
              Add Note
            </button>
          </form>
        </div>

        {/* Right Side */}
        <div className="lg:w-[65%] mt-8 lg:mt-0 backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-bold">
              📚 Recent Notes
            </h1>

            <span className="bg-purple-600 px-4 py-2 rounded-full text-sm font-bold">
              {task.length} Notes
            </span>
          </div>

          <div className="mt-8 h-[70vh] overflow-auto">

            {task.length === 0 ? (
              <div className="h-full flex justify-center items-center flex-col text-gray-400">
                <div className="text-7xl mb-4">
                  📄
                </div>
                <h2 className="text-2xl font-bold">
                  No notes yet
                </h2>
                <p>Add your first note</p>
              </div>
            ) : (

              <div className="flex flex-wrap gap-6">

                {task.map((elem, idx) => {

                  return (

                    <div
                      key={idx}
                      className="w-50  min-h-64 bg-cover item-start bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black rounded-2xl p-5 shadow-xl hover:-translate-y-2 hover:rotate-1 transition-all duration-300 flex flex-col justify-between"
                    >

                      <div>
                        <h3 className="font-bold text-xl break-words">
                          {elem.title}
                        </h3>

                        <p className="mt-3 text-sm text-gray-700 break-words">
                          {elem.details}
                        </p>
                      </div>

                      <button
                        onClick={() => deleteNote(idx)}
                        className="mt-5 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 font-semibold active:scale-95 transition-all"
                      >
                        Delete
                      </button>

                    </div>

                  )

                })}

              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  )
}

export default App