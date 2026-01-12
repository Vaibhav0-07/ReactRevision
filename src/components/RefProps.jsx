import {useRef, forwardRef} from 'react'

//w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus: ring-2 focus:ring-blue-500  

const CustomInput = forwardRef(({label, placeholder, classname}, ref) => {
  return(
    <div className='mb-4'>
      <label className='block text-gray-700 font-medium mb-2'>{label}</label>
      <input
      ref = {ref}
      type = 'text'
      placeholder = {placeholder}
      className={`w-full px-4 py-2 text-gray-600 focus:outline-none border border-gray-300 ring-blue-50 focus: ring-2 focus:ring-blue-500 rounded-lg  ${classname}`}
        />
    </div>
  )
})

//When ever we use "const CustomInput = forwardRef(({label, placeholder, classname}, ref) => {}" now react see the component as
//forwardRef instead of CustomInput so whenever we will debug then it always give error for forwardRef not for CustomInput
//so we just provide the component name that will be displayed during debugging instead of forwardRef.
CustomInput.displayName = 'CustomInput' //mentioned above

function RefProps() {

  const inputRef = useRef('')
  const secondInputRef = useRef('')

  const focusInput = () => {
    inputRef.current?.focus()
  }
  const getInput = () => {
    if(inputRef.current){
      alert(`Input value is : ${inputRef.current.value}`)
    }
  }
  const clearInput = () => {
    if(inputRef.current){
      inputRef.current.value = ''
      inputRef.current.focus()
    }
  }

  const focusSecondInput = () => {
    secondInputRef.current?.focus()
  }
  const getSecondInput = () => {
    if(secondInputRef.current){
      alert(`Input value is : ${secondInputRef.current.value}`)
    }
  }
  const clearSecondInput = () => {
    if(secondInputRef.current){
      secondInputRef.current.value = ''
      secondInputRef.current.focus()
    }
  }

  return (
    <section className='p-8 bg-white rounded-xl shadow-lg'>
      <h2 className={`text-3xl font-bold mb-4 text-gray-800`}>Ref Props</h2>
      <p className={`text-gray-600 mb-6`}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Praesentium dolorum ipsum consequatur magnam nam suscipit iure nulla. Sit, odio minus?</p>
      <div>
        <div className='p-8 bg-blue-50 rounded-xl shadow-lg'>
          <h3 className={`text-xl font-bold mb-4 text-gray-800`}>Try it out!</h3>
          <CustomInput
            ref = {inputRef}
            label = 'First input with ref'
            placeholder = 'Type Something...'
          />
          <CustomInput
            ref = {secondInputRef}
            label = 'Second input with ref'
            placeholder = 'Type Something else...'
          />
        </div>

        <div className="flex flex-wrap mt-2 mb-2">
          <button onClick={focusInput} className='rounded-lg hover:scale-105 transition duration-150 text-xl px-7 py-2 mx-4 my-2 bg-blue-600 hover:bg-blue-400 text-white'>
            Focus first
          </button>

          <button onClick={focusSecondInput} className='rounded-lg hover:scale-105 transition duration-150 text-xl px-7 py-2 mx-4 my-2 bg-amber-600 hover:bg-amber-400 text-white'>
            Focus second
          </button>

          <button onClick={getInput} className='rounded-lg hover:scale-105 transition duration-150 text-xl px-7 py-2 mx-4 my-2 bg-red-600 hover:bg-red-400 text-white'>
            Get first
          </button>

          <button onClick={getSecondInput} className='rounded-lg hover:scale-105 transition duration-150 text-xl px-7 py-2 mx-4 my-2 bg-green-600 hover:bg-green-400 text-white'>
            Get second
          </button>

          <button onClick={clearInput} className='rounded-lg hover:scale-105 transition duration-150 text-xl px-7 py-2 mx-4 my-2 bg-fuchsia-600 hover:bg-fuchsia-400 text-white'>
            Clear first
          </button>

          <button onClick={clearSecondInput} className='rounded-lg hover:scale-105 transition duration-150 text-xl px-7 py-2 mx-4 my-2 bg-pink-600 hover:bg-pink-400 text-white'>
            Clear second
          </button>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
          <h4 className="font-semibold text-gray-800 mb-2">
            When to use refs:
          </h4>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Managing focus, text selection, or media playback</li>
            <li>Triggering imperative animations</li>
            <li>Integrating with third-party DOM libraries</li>
            <li>Accessing DOM measurements (scroll position, element size)</li>
          </ul>
        </div>
      </div>
    </section>
  ) 
}

export default RefProps