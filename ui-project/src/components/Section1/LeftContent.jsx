import React from 'react'

const LeftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/3 bg-blue-600 '>
       <div className='p-4'>
        <h3 className='text-6xl font-bold mb-5'>Prospective <br/><span>Customer </span><br/>Segmentation</h3>
        <p className='text-xl'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dicta nisi, molestiae deleniti temporibus sapiente adipisci aliquid fugiat quaerat consequatur, dolorem iste quos deserunt sit itaque, sequi quam. Minima, veritatis consectetur.</p>
       </div>
       <div className='text-8xl'>
          <svg
          className='icon'
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 24 24'
          role='img'
          aria-label='Arrow right up'
          
        >
          <path
            d='M7 17.5L16.5 8 13 8a1 1 0 0 1 0-2h5.5a1 1 0 0 1 1 1V12a1 1 0 0 1-2 0L14 8.5 4.5 18a1 1 0 0 1-1.4-1.4Z'
            fill='currentColor'
          />
        </svg>
       </div>
    </div>
  )
}

export default LeftContent