import { useState, useRef, useEffect } from 'react';
import Projects from './Projects.jsx';
import Contact from './Contact.jsx';

export default function Portfolio() {
  const [activeButton, setActiveButton] = useState('work');

  return (
    <div className="flex flex-col min-h-screen w-full items-center py-12">
      {/* <div className='fixed top-0 left-0 aspect-square h-16 bg-neutral-800 text-lighter flex justify-center items-center'>
        <a href='/'>NT</a>
      </div> */}
      <div className="fixed bottom-0 right-0">
        <img className="aspect-auto h-16 opacity-5 pointer-events-none" src="/src/assets/signature.png"/>
      </div>
      <div className="flex gap-8">
        <div className="relative hidden md:inline-block lg:inline-block">
          <img src="/src/assets/me.jpg" alt="Me" className="outline-2 outline-neutral-700 pointer-events-none aspect-square object-cover h-64 shadow-md -rotate-2" />
          <img src="/src/assets/pin.png" className="pointer-events-none absolute -top-10 left-[33%] aspect-square h-16 w-16 z-10" />
        </div>
        <div className="flex flex-col justify-end mb-2">
          <div className="relative inline-block">
            <span className="border-b-0 border-dashed border-black text-[57px] tracking-[0.09em] absolute top-1 left-0 h-full z-1 text-transparent bg-transparent overflow-hidden whitespace-nowrap [word-spacing:0px] selection:bg-blue-600!">Nicholas Tan</span>
            <img src="/src/assets/name.png" alt="Nicholas Tan" className="pointer-events-none select-none -ml-6 z-2 relative" height="104" width="456"/>
          </div>
          <p className="font-mono mb-8">Software Developer&nbsp;&#10991;&nbsp;New York City</p>
          <ul className="flex flex-row gap-4 text-neutral-700">
            <li>
              <a 
                href="https://github.com/NicholasTan0" 
                className="flex hover:text-neutral-800 relative group after:content-[attr(data-title)] after:absolute after:bottom-full after:left-1/2 after:-translate-x-1/2 after:bg-neutral-800 after:text-white after:text-sm after:px-2 after:py-1 after:rounded after:opacity-0 after:pointer-events-none after:transition-all after:duration-200 hover:after:opacity-100 hover:after:-translate-y-1 focus:after:hidden" 
                data-title="GitHub"
                target="_blank" 
                rel="noopener noreferrer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
                </svg>
              </a>
            </li>
            <li>
              <a 
                href="https://linkedin.com/in/NicholasTan0" 
                className="flex hover:text-neutral-800 relative group after:content-[attr(data-title)] after:absolute after:bottom-full after:left-1/2 after:-translate-x-1/2 after:bg-neutral-800 after:text-white after:text-sm after:px-2 after:py-1 after:rounded after:opacity-0 after:pointer-events-none after:transition-all after:duration-200 hover:after:opacity-100 hover:after:-translate-y-1 focus:after:hidden" 
                data-title="LinkedIn"
                target="_blank" 
                rel="noopener noreferrer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
                </svg>
              </a>
            </li>
            <li>
              <a 
                href="https://dribbble.com/NicholasTan0" 
                className="flex hover:text-neutral-800 relative group after:content-[attr(data-title)] after:absolute after:bottom-full after:left-1/2 after:-translate-x-1/2 after:bg-neutral-800 after:text-white after:text-sm after:px-2 after:py-1 after:rounded after:opacity-0 after:pointer-events-none after:transition-all after:duration-200 hover:after:opacity-100 hover:after:-translate-y-1 focus:after:hidden" 
                data-title="Dribbble"
                target="_blank" 
                rel="noopener noreferrer">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M8 0C3.584 0 0 3.584 0 8s3.584 8 8 8c4.408 0 8-3.584 8-8s-3.592-8-8-8m5.284 3.688a6.8 6.8 0 0 1 1.545 4.251c-.226-.043-2.482-.503-4.755-.217-.052-.112-.096-.234-.148-.355-.139-.33-.295-.668-.451-.99 2.516-1.023 3.662-2.498 3.81-2.69zM8 1.18c1.735 0 3.323.65 4.53 1.718-.122.174-1.155 1.553-3.584 2.464-1.12-2.056-2.36-3.74-2.551-4A7 7 0 0 1 8 1.18m-2.907.642A43 43 0 0 1 7.627 5.77c-3.193.85-6.013.833-6.317.833a6.87 6.87 0 0 1 3.783-4.78zM1.163 8.01V7.8c.295.01 3.61.053 7.02-.971.199.381.381.772.555 1.162l-.27.078c-3.522 1.137-5.396 4.243-5.553 4.504a6.82 6.82 0 0 1-1.752-4.564zM8 14.837a6.8 6.8 0 0 1-4.19-1.44c.12-.252 1.509-2.924 5.361-4.269.018-.009.026-.009.044-.017a28.3 28.3 0 0 1 1.457 5.18A6.7 6.7 0 0 1 8 14.837m3.81-1.171c-.07-.417-.435-2.412-1.328-4.868 2.143-.338 4.017.217 4.251.295a6.77 6.77 0 0 1-2.924 4.573z"/>
                </svg>
              </a>
            </li>
            <li>
              <a 
                href="https://x.com/ntbuilds" 
                className="flex hover:text-neutral-800 relative group after:content-[attr(data-title)] after:absolute after:bottom-full after:left-1/2 after:-translate-x-1/2 after:bg-neutral-800 after:text-white after:text-sm after:px-2 after:py-1 after:rounded after:opacity-0 after:pointer-events-none after:transition-all after:duration-200 hover:after:opacity-100 hover:after:-translate-y-1 focus:after:hidden" 
                data-title="X/Twitter"
                target="_blank" 
                rel="noopener noreferrer">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/>
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <nav className="flex border-y border-black mt-6 mb-4 font-mono w-[min(80%,750px)] justify-center">
        <ul className="flex flex-row gap-16">
          <li>
            <button 
            className={`text-lg py-2 cursor-pointer ${activeButton === 'work' ? 'text-blue-600 border-b-2 -mb-1' : ''}`}
            onClick={() => setActiveButton('work')}
            >
              {`Projects`.toUpperCase()}
            </button>
          </li>
          <li>
            <button 
            className={`text-lg py-2 cursor-pointer ${activeButton === 'blog' ? 'text-blue-600 border-b-2 -mb-1' : ''}`}
            onClick={() => setActiveButton('blog')}
            >
              {`Blog`.toUpperCase()}
            </button>
          </li>
          <li>
            <button 
            className={`text-lg py-2 cursor-pointer ${activeButton === 'contact' ? 'text-blue-600 border-b-2 -mb-1' : ''}`}
            onClick={() => setActiveButton('contact')}
            >
              {`Contact`.toUpperCase()}
            </button>
          </li>
        </ul>
      </nav>
      {activeButton === 'work' && (
        <Projects/>
      )}
      {activeButton === 'blog' && (
        <div className="flex flex-col items-center h-full">
          <p>WIP</p>
        </div>
      )}
      {activeButton === 'contact' && (
        <Contact/>
      )}
    </div>
  )
}