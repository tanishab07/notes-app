import { PencilLine, StickyNote, Plus, FileText, FolderOpen, Search, Trash, CalendarDays } from 'lucide-react';
import { useState } from 'react';

const App = () => {

  // -------------------- STATE MANAGEMENT --------------------

  // Stores the heading entered by the user
  const [heading, setHeading] = useState('')

  // Stores the note description
  const [note, setNote] = useState('')
  
  // Stores all created notes
  const [task, setTask] = useState([])

  // Stores the search input
  const [search, setSearch] = useState('')

  // -------------------- NOTE COLORS --------------------

  // Different border colors for individual notes
  const noteColors = [
  '#8B3DFF', // Purple
  '#318BFF', // Blue
  '#43C995', // Green
  '#F5A45B', // Orange
  '#E83E9D'  // Pink
 ]

   // -------------------- EVENT HANDLERS --------------------

  // Prevents the form from refreshing the page
  const submitHandler = (e) =>{
    e.preventDefault()
  }

  // Deletes a note using its original array index
  const deletenote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }

  // -------------------- SEARCH AND SORTING --------------------

  // Moves matching notes to the beginning of the list
  const sortedTasks = task
  .map((elem, idx) => ({ ...elem, originalIndex: idx }))
  .sort((a, b) => {
    const aMatch = a.heading.toLowerCase().includes(search.toLowerCase())
    const bMatch = b.heading.toLowerCase().includes(search.toLowerCase())

    return Number(bMatch) - Number(aMatch)
  })

  

  return (
    <div className='h-dvh overflow-hidden flex flex-col min-[1200px]:flex-row w-full bg-[#080711] text-[#F8F7FF] inset-shadow-sm inset-shadow-[#6035ED]'>

      {/* ==================== ADD NOTE SECTION ==================== */}

      {/* Note Form */}
      
      <form
        onSubmit={(e) => {
          submitHandler(e)

          const copyTask = [...task]
          copyTask.push({
            heading,
            note,
            color: noteColors[task.length % noteColors.length],
            date: new Date().toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })
          })
          setTask(copyTask)
          setHeading('')
          setNote('')
        }}
        className='h-[58dvh] min-h-0 shrink-0 p-3 sm:p-4 min-[1200px]:w-1/2 min-[1200px]:h-full min-[1200px]:p-10'
      >

        <div className='bg-[#11101F] h-full min-h-0 px-4 py-3 sm:px-5 sm:py-4 min-[1200px]:py-8 w-full rounded-2xl inset-shadow-sm inset-shadow-[#8050F5] flex flex-col gap-4 overflow-hidden lg:h-9/12'>

          {/* Notes Heading */}
          <div className='flex shrink-0 p-2 sm:p-3 min-[1200px]:p-5 gap-2 border-b border-[#292644]'>
            <FileText
              className='bg-[#29195e] p-2 rounded-2xl h-15 w-15 text-[#B9A8F5]'
              size={40}
            />

            <div>
              <h1 className='text-2xl font-bold'>
                Add a Note
              </h1>

              <p className='text-lg font-light text-[#A8A6C5]'>
                Capture your thoughts, ideas and more...
              </p>
            </div>
          </div>

          {/* Form Controls */}
          <div className='flex-1 min-h-0 flex flex-col gap-4'>

            {/* Note Heading Input */}
            <div className='relative flex items-center w-full shrink-0'>
              <PencilLine
                className='absolute left-4 w-5 h-5 text-gray-400 pointer-events-none'
              />

              <input
                type="text"
                placeholder="Enter Notes Heading..."
                className='pl-12 px-3 py-4 w-full border-2 border-[#39394D] rounded-2xl text-xl bg-[#171629] focus:outline-none focus:border-[#8055FF] max-[380px]:py-3'
                value={heading}
                onChange={(e) => setHeading(e.target.value)}
              />
            </div>

            {/* Note Details Textarea */}
            <div className='relative w-full flex-1 min-h-20 min-[1200px]:flex-none'>
              <StickyNote
                className='absolute left-4 top-5 w-5 h-5 text-gray-400 pointer-events-none'
              />

              <textarea
                id='textarea'
                placeholder="Write Details..."
                className='pl-12 px-3 py-4 w-full h-full min-h-0 min-[1200px]:h-40 border-2 border-[#39394D] rounded-2xl text-xl bg-[#171629] focus:outline-none focus:border-[#8055FF] resize-none'
                value={note}
                onChange={(e) => {
                  setNote(e.target.value)
                }}
              />
            </div>

            {/* Add Note Button */}
            <button className='bg-[#8055FF] hover:bg-[#6d3df5] text-white text-2xl max-[380px]:text-lg p-3 max-[380px]:p-1 rounded-2xl flex justify-center items-center w-full gap-2 max-[380px]:gap-1 shrink-0 cursor-pointer transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#8055FF]/40 active:translate-y-0 active:scale-[0.98]'>
              <Plus
                className='transition-transform duration-200 group-hover:rotate-90'
              />
              Add Notes
            </button>

          </div>
        </div>
      </form>

      {/* ==================== YOUR NOTES SECTION ==================== */}

      <div className='flex-1 min-h-0 min-w-0 overflow-hidden p-3 sm:p-4 min-[1200px]:w-1/2 min-[1200px]:p-10'>

        {/* Notes Container */}

        <div className='bg-[#11101F] inset-shadow-sm inset-shadow-[#8050F5] rounded-3xl p-3 sm:p-4 min-[1200px]:p-8 h-full min-h-0 flex flex-col overflow-hidden'>

          {/* Notes Section Header */}

          <div className='flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between shrink-0 p-3 max-[380px]:py-1'>
            <div className='flex items-center gap-3 min-w-0'>
              <FolderOpen 
                className='text-[#B9A8F5] p-2 bg-[#29195e] rounded-2xl' 
                size={50}
              />

              <div className='min-w-0'>
                <h1 className='text-xl sm:text-2xl font-bold whitespace-nowrap'>
                  Your Notes
                </h1>
                <span className='text-xs sm:text-sm font-light text-[#A8A6C5]'>
                  All your saved notes in one place
                </span>
              </div>
            </div>

            {/* Search Notes Input */}
            
            <div className='w-full sm:w-64 min-w-0 p-3 bg-[#171629] border border-[#39394D] rounded-full flex items-center gap-2'>
              <Search 
                className='shrink-0' 
                size={22}
              />

              <input 
                className='w-full min-w-0 bg-transparent text-sm sm:text-base outline-none' type="text" 
                placeholder="Search notes..."  
                value={search}
                onChange={(e)=>{
                  setSearch(e.target.value)
                }}
              />
            </div>
          </div>

          {/* ==================== NOTES DISPLAY ==================== */}

          <div id='noteSection' className='flex-1 min-h-0 overflow-y-auto overscroll-contain'>

            {/* Displaying Notes Using Map */}
            
              <div className='grid grid-cols-1 sm:grid-cols-2 items-start gap-5 p-2 sm:p-5'>

              {/* Individual Note Card */}

              {sortedTasks.map(function(elem, idx){
                return (

                  <div 
                    key={elem.originalIndex} 
                    className='relative bg-[#1b1931] border-l-8 min-h-40 h-fit w-full min-w-0 rounded-3xl p-4 sm:p-5'
                    style={{ borderLeftColor: elem.color || '#318BFF' }}
                  >

                    {/* Note Heading and Icon */}

                    <div className='flex items-center gap-2 min-w-0'>
                      <FileText 
                        className='bg-[#29195e] p-2 rounded-2xl text-[#B9A8F5] shrink-0' 
                        size={40} 
                      />

                      <h1 className='text-lg sm:text-xl font-bold min-w-0 flex-1 pr-7 break-words [overflow-wrap:anywhere]'>
                        {elem.heading}
                      </h1>

                      {/* Delete Note Button */}

                      <button 
                        onClick={()=>{
                          deletenote(elem.originalIndex)
                        }} 
                        className='absolute text-[#85839F] right-4 top-7 cursor-pointer active:scale-95'
                      >
                        <Trash size={20} />
                      </button>
                    </div>

                    {/* Note Description */}

                    <div id='para' className='mt-4 px-1 text-[#85839F] max-h-20 overflow-y-auto overscroll-contain'>
                      <p className='whitespace-pre-wrap [overflow-wrap:anywhere]'>
                        {elem.note}
                      </p>
                    </div>

                    {/* Note Creation Date */}

                    <div className='flex items-center gap-2 mt-3 text-xs text-[#A8A6C5]'>
                      <CalendarDays size={16} />
                      <span>{elem.date}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App