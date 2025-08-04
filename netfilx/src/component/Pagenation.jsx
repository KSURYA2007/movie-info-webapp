import React from 'react'

function Pagenation({ handepev, handenext, pageno }) {
  return (
    <div className='flex justify-center mt-8'>
      <button onClick={handepev} className='px-4 py-2 bg-gray-700 text-white rounded-l'>Previous</button>
      <span className='px-4 py-2 bg-gray-800 text-white'>{pageno}</span>
      <button onClick={handenext} className='px-4 py-2 bg-gray-700 text-white rounded-r'>Next</button>
    </div>
  );
}

export default Pagenation