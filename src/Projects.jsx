import { projects } from './projects.js'
import { useState, useRef, useEffect } from 'react';

export default function Projects() {
    const [starred, setStarred] = useState(() => {
    const storedStarred = localStorage.getItem('starredProjects');
        return storedStarred ? JSON.parse(storedStarred) : [];
    });
    const [filter, setFilter] = useState("");
    const [projectList, setProjectList] = useState(projects);

    useEffect(() => {
        localStorage.setItem('starredProjects', JSON.stringify(starred));
    }, [starred]);

    useEffect(() => {
        const matchedProjects = projects.filter(project => 
        project.tags.some(tag => tag && filter.toLowerCase().includes(tag))
        );
        if(matchedProjects.length == 0) setProjectList(projects);
        else setProjectList(matchedProjects);
    }, [filter])

    const handleChange = (event) => {
        setFilter(event.target.value);
    };

    return (
        <>
        <div className="flex flex-row items-center mb-4 font-mono">
          {/* <div className="flex flex-row items-center gap-1 px-1.5 mr-6 text-nowrap ">
            <label htmlFor="sort-work">
              <svg height="16" width="16" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M11.5 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L11 2.707V14.5a.5.5 0 0 0 .5.5m-7-14a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L4 13.293V1.5a.5.5 0 0 1 .5-.5"/>
              </svg>
            </label>
            <select 
              className="cursor-pointer p-1" 
              name="sort" 
              id="sort-work"
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
            >
              <option value="recent">Most Recent</option>
              <option value="liked">Most Liked</option>
            </select>
          </div> */}
          
          <div className="flex flex-row items-center gap-1 px-1.5 text-nowrap">
            <label htmlFor="tech-select">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M11.5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9.05 3a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0V3zM4.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M2.05 8a2.5 2.5 0 0 1 4.9 0H16v1H6.95a2.5 2.5 0 0 1-4.9 0H0V8zm9.45 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-2.45 1a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0v-1z"/>
              </svg>
            </label>
            <select 
              value={filter}
              onChange={handleChange}
              id="tech-select" 
              className="cursor-pointer p-1"
            >
              <option value="">Filter (Show All)</option>
              <optgroup label="Languages">
                <option>Python</option>
                <option>JavaScript</option>
                <option>HTML/CSS</option>
                <option>Bash</option>
              </optgroup>
              <optgroup label="Frameworks">
                <option>React</option>
                <option>Next.js/Express</option>
                <option>Spring Boot</option>
                <option>FastAPI</option>
              </optgroup>
              <optgroup label="Databases">
                <option>MySQL/PostgreSQL</option>
                <option>MongoDB</option>
                <option>Redis</option>
              </optgroup>
              <optgroup label="Tools">
                <option>Docker</option>
                <option>Kubernetes</option>
                <option>Wireshark</option>
              </optgroup>
              <optgroup label="Cloud">
                <option>AWS</option>
                <option>Microsoft Azure</option>
                <option>GCP</option>
              </optgroup>
            </select>
          </div>
        </div>

        <div className="sm:columns-1 md:columns-2 lg:columns-3 h-full items-start w-[80%]">
          {projectList.map((project, index) => (
              <div 
                key={index} 
                className="bg-lighter text-neutral-800 p-4 mb-4 relative break-inside-avoid shadow-md font-display"
              >
                <button 
                  className="cursor-pointer absolute top-4 right-4 flex hover:text-neutral-800 group after:content-[attr(data-title)] after:absolute after:bottom-full after:left-1/2 after:-translate-x-1/2 after:bg-neutral-800 after:text-white after:text-sm after:px-2 after:py-1 after:rounded after:opacity-0 after:pointer-events-none after:transition-all after:duration-200 hover:after:opacity-100 hover:after:-translate-y-1 focus:after:hidden" 
                  data-title="Like"
                  onClick={() => {
                    if (starred.includes(project.id)) {
                      setStarred(starred.filter(id => id !== project.id));
                    } else {
                      setStarred([...starred, project.id]);
                    }
                  }}
                >
                    {starred.includes(project.id) ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="red" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
                      </svg>
                    )}
                </button>
                <a 
                  className="absolute bottom-4 right-4 cursor-pointer flex hover:text-neutral-800 group after:content-[attr(data-title)] after:absolute after:bottom-full after:left-1/2 after:-translate-x-1/2 after:bg-neutral-800 after:text-white after:text-sm after:px-2 after:py-1 after:rounded after:opacity-0 after:pointer-events-none after:transition-all after:duration-200 hover:after:opacity-100 hover:after:-translate-y-1 focus:after:hidden after:z-1" 
                  data-title="Visit"
                  href='https://github.com/NicholasTan0/WhoDat' 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" className='fill-neutral-600' viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0z"/>
                  </svg>
                </a>
                <div className='w-[90%]'>
                  <h2 className="text-xl font-bold mb-2">{project.title}</h2>
                  <p>{project.description}</p>
                  {/* <img src={project.img}/> */}
                </div>
              </div>
          ))}
        </div>
        </>
    )
}