import { useEffect, useState } from 'react';
import '../index.css'
function Porforlio(){
    const[selected_Project,setProjectActive] = useState("all");
    const [projects, setProjects] = useState([]);

        useEffect(()=>{
            fetch('/projectTemporary.json')
                .then(res => res.json())
                .then(data =>{
                    setProjects(data)
                    console.log(data)
                })
        },[]);
    return(
        <div className="contentCard-container">
           <h1 className='content-title'>Portfolio</h1>
            <div className="line"></div>

            <div className="projects">
                <div className="projects-nav">
                    <ul>
                        <li><button className={selected_Project === "all"? " allButton active-portfolio":"allButton"} onClick={()=> {setProjectActive("all")}}>All</button></li>
                        <li><button className={selected_Project === "webdev"? " webdevButton active-portfolio":"webdevButton"} onClick={()=> {setProjectActive("webdev")}}>Web Developement</button></li>
                        <li><button className={selected_Project === "appdev"? " appdevButton active-portfolio":"appdevButton"} onClick={()=> {setProjectActive("appdev")}}>Applications</button></li>
                        <li><button className={selected_Project === "gamedev"? " gameButton active-portfolio":"gameButton"} onClick={()=> {setProjectActive("gamedev")}}>Games</button></li>
                        <li><button className={selected_Project === "webDesign"? " webDesign active-portfolio":"webDesign"} onClick={()=> {setProjectActive("webDesign")}}>Web Design</button></li>
                    </ul>
                </div>
                <div className="projects-group">
                    
                    {projects
                        .filter(project_obj => selected_Project  === "all" || project_obj.category === selected_Project)
                        .map(project_obj =>(
                            <div className="project-item" key={project_obj.id}>
                        <div className="project-img" width={"300px"} height={"200px"}>
                            <img src={project_obj.img} alt="Project Picture" />
                              <div className="view-project">
                                 <svg xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960" width="50px" fill="rgb(255, 206, 122)"><path d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z"/></svg>
                            </div>
                        </div>
                        <h3 className='name-of-Project'>{project_obj.title}</h3>
                        <p className='type-of-project'>{project_obj.category}</p>
                    </div>
                        ))
                    }
                     
                </div>
            </div>
        </div>

    );

}

export default Porforlio;