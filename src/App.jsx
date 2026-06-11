import React from 'react'

function Button()
{
  return (
    <>
      <button onClick>
        click me
      </button>
    </>
  )
}

function App() {
  return (
    <div className='check'>
      <Button />
      check do this
    </div>
  )
}

export default App
