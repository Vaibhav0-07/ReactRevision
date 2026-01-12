import React, { useState } from 'react';  

function Button({color, disabled, onClick, size, text}){
  return(
    <button
      onClick ={onClick}
      disabled= {disabled}
      className={`
        rounded-lg hover:scale-105 transition duration-150 
        ${size === 'small' ? 'text-sm px-3 py-1 mx-4 my-3' : ''}
        ${size === 'medium' ? 'text-xl px-7 py-2 mx-4 my-2' : ''}
        ${size === 'large' ? 'text-3xl px-12  py-3 mx-4 my-1' : ''}
        ${color === 'primary' ? 'bg-blue-600 hover:bg-blue-400 text-white' : ''}
        ${color === 'secondary' ? 'bg-amber-600 hover:bg-amber-400 text-white' : ''}
        ${color === 'danger' ? 'bg-red-600 hover:bg-red-400 text-white' : ''}
        ${color === 'success' ? 'bg-green-600 hover:bg-green-400 text-white' : ''}
        ${color === 'reset' ? 'bg-fuchsia-600 hover:bg-fuchsia-400 text-white' : ''}
        ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
      `}>
        {text}
      </button>
  )
}

function BasicProps() {
  const [clickCount, setClickCount] = useState(0);
  return (
    <section className='p-8 bg-white rounded-xl shadow-2xl'>
      <h2 className={`content-center text-gray-800 text-3xl font-bold mb-4 `}>Basics Props</h2>
      <h1 className='text-red-500 font-bold text-xl mb-2'>Click Count is {clickCount}</h1>
      <p className='text-gray-800 mb-6'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptate quo cupiditate nobis, magnam dignissimos iure totam,
        quibusdam distinctio vel accusantium laboriosam. Est aperiam, quaerat reprehenderit obcaecati porro rem voluptate ab.</p>

    //Different colour buttons
      <div className="space-y-0.5">
        <h3 className='text-gray-800 font-bold'>Different Colors</h3>
        <div className="flex flex-wrap gap-3">

          <Button
          text='Primary Button'
          color='primary'
          onClick={() => setClickCount(clickCount + 1)}
          size='medium'
          disabled={false}
          />

          <Button
          text='Secondary Button'
          color='secondary'
          onClick={() => setClickCount(clickCount + 1)}
          size='medium'
          disabled={false}
          />

          <Button
          text='Danger Button'
          color='danger'
          onClick={() => setClickCount(clickCount + 1)}
          size='medium'
          disabled={false}
          />

          <Button
          text='Success Button'
          color='success'
          onClick={() => setClickCount(clickCount + 1)}
          size='medium'
          disabled={false}
          />

          <Button
          text='Reset Button'
          color='reset'
          onClick={() => setClickCount(0)}
          size='medium'
          disabled={false}
          />

        </div>
      </div>

    //Different Size buttons
      <div className="space-y-0.5">
        <h3 className='text-gray-800 font-bold'>Different Sizes</h3>
        <div className="flex flex-wrap gap-3">

          <Button
          text='Small'
          color='primary'
          onClick={() => setClickCount(clickCount + 1)}
          size='small'
          disabled={false}
          />

          <Button
          text='Medium'
          color='primary'
          onClick={() => setClickCount(clickCount + 1)}
          size='medium'
          disabled={false}
          />

          <Button
          text='Large'
          color='primary'
          onClick={() => setClickCount(clickCount + 1)}
          size='large'
          disabled={false}
          />

        </div>
      </div>

    //Disabled and Non-disabled buttons
      <div className="space-y-0.5">
        <h3 className='text-gray-800 font-bold'>Non-disabled and disabled</h3>
        <div className="flex flex-wrap gap-3">

          <Button
          text='Non-disabled Button'
          color='primary'
          onClick={() => setClickCount(clickCount + 1)}
          size='medium'
          disabled={false}
          />

          <Button
          text='Disabled Button'
          color='primary'
          onClick={() => setClickCount(clickCount + 1)}
          size='medium'
          disabled={true}
          />

        </div>
      </div>

    </section>
  )
}

export default BasicProps