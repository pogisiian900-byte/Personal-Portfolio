import './index.css'

import AboutUs from './content-file/aboutus.jsx'
import RESUME from './content-file/resume.jsx'
import PORTFOLIO from './content-file/portfolio.jsx'

import { useState } from 'react';
function ContentCard(){
    
    const [activeSection,setActiveSelection] = useState("portfolio");

    return(
           <>
           
           <nav className='navigation'>
                <ul>
                    <li><button className={activeSection === "about"? "about active": "about"} onClick={()=>{setActiveSelection("about")}}>About</button></li>
                    <li><button className={activeSection === "resume"? "resume active": "resume"} onClick={()=> setActiveSelection("resume")}>Resume</button></li>
                    <li><button className={activeSection === "portfolio"? "portfolio active": "portfolio"} onClick={()=> setActiveSelection("portfolio")}>Porfolio</button></li>
                    <li><button>Blog</button></li>
                    <li><button>Contact</button></li>
                </ul>
             </nav> 
             
             <div className="main-content">
                <div className ={`aboutus-content ${activeSection === "about" ? "show-section": ""}`} >
                     <AboutUs></AboutUs>
                </div>
        
        
                <div className ={`resume-content ${activeSection === "resume" ? "show-section": ""}`} >
                    <RESUME></RESUME>
                </div>

                <div className={`portfolio-content ${activeSection === "portfolio" ? "show-section": ""}`}>
                    <PORTFOLIO></PORTFOLIO>
                </div>
             </div>
        </>
    );
}

export default ContentCard  