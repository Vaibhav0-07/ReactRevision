import './App.css'
import BasicProps from "./components/BasicProps.jsx";
import ChildrenProps from "./components/ChildrenProps.jsx";
import ComplexProps from "./components/ComplexProps.jsx";
import RefProps from "./components/RefProps.jsx";
import ThemeToggler from "./components/ThemeToggler.jsx";

function Navigation(){
  const isDark =  true;
  const sections = [
    {id:'basics', label:'Basic Props', icon:'🔰'},
    {id:'children', label:'Children Props', icon:'💫'},
    {id:'complex', label:'Complex Props', icon:'😶‍🌫️'},
    {id:'ref', label:'Ref Props', icon:'🙌'},
    {id:'theme', label:'Theme Toggler', icon:'🎨'}
  ]

  return (
    <nav className={`sticky top-0 z-50 shadow-md text-white transition-colors ${isDark ? '*:bg-gray-800' : 'bg-white'}`}>
      <div className='container mx-auto px-2 py-2'>
        <div className='flex flex-wrap gap-2 justify-center'>
          {
            sections.map((section)=>(
              <button key = {section.id}
                className='px-4.5 py-2.5 mx-4 my-2 rounded-lg bg-blue-600 font-medium hover:bg-orange-600 hover:transition duration-300 hover:scale-109 hover:shadow-md'>
                <span className='mr-1'>{section.icon}</span>
                {section.label} 
              </button>
            ))
          }
        </div>
      </div>
    </nav>
  )
}

function AppContent(){
  const isDark =  true;
  return <div className={`min-h-screen bg-gray-800`}>
    <Navigation/>
    <div className={`container mx-auto px-4 py-8  ${!isDark ? 'bg-white' : 'bg-gray-800'}`}>
        <header className={`text-center mb-12 transition-colors ${isDark ? 'text-white' : 'text-gray-800'}`}>
          <h1 className='text-5xl font-bold mb-4'>React Props Explained</h1>
          <p className={`text-xl ${isDark ? "text-white" : "text-gray-800"}`}>A comprehensive guide to understand props in React</p>
        </header>
        <div className={`space-y-8 ${isDark ? 'text-white' : 'text-gray-800'}`}>
          <div id='basic' className='scroll-mt-200'>
            <BasicProps/>
          </div>
          <div id='children' className='scroll-mt-200'>
            <ChildrenProps/>
          </div>
          <div id='complex' className='scroll-mt-200'>
            <ComplexProps/>
          </div>
          <div id='ref' className='scroll-mt-200'>
            <RefProps/>
          </div>
          <div id='theme' className='scroll-mt-200'>
            <ThemeToggler/>
          </div>
        </div>
        <footer className={`mt-12 text-center pb-8 transition-colors ${isDark ? 'text-white' : 'text-gray-800'}`}>
          <p className='text-sm'>Made with 💛 using Bun, Vite and Tailwind CSS</p>
        </footer>
    </div>
  </div>
}

function App() {
  return (
    <AppContent/>
  )
}

export default App
