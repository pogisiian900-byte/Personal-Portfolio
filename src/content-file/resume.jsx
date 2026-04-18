import '../index.css'
import book1 from '../assets/icons of info/book1.png'
import book2 from '../assets/icons of info/book2.png'
function Resume(){
    const webDev_percent = 20;
    const gameDev_percent = 0;
    const appDev_percent = 10;
    const webDesign_percent = 5;
    return(
         <div className="contentCard-container">
            <h1 className='content-title'>Resume</h1>
            <div className="line"></div>
            
            <div className="education-title">
                <img src={book1} alt="" width={"100px"} height={"100px"}/>
                <h1>Education</h1>
            </div>
            
                <div className="education-group">
                    <div className="education-item-group">
                    <div className="point-div">
                        <div className='point-circle'></div>
                        <br />
                        <div className="point-line"></div>
                    </div>
                    <div className="edu-info-group">
                        <h2>Bulacan State University (Bustos Campus)</h2>
                        <p className='edu-date'><b>2023 -2026</b></p>
                        <p className='edu-info-text'>Took the course of Bachelor of Computer and major in Web & Mobile Application Development. </p>
                    </div>
                    </div>

                    <div className="education-item-group">
                        <div className="point-div">
                            <div className='point-circle'></div>
                            <br />
                            <div className="point-line"></div>
                        </div>
                        <div className="edu-info-group">
                            <h2>Lourdes College of Bulacan, Inc</h2>
                            <p className='edu-date'><b>2017 -2022</b></p>
                            <p className='edu-info-text'>Finished at LCB</p>
                        </div>
                    </div>

                        <div className="education-item-group">
                        <div className="point-div">
                            <div className='point-circle'></div>
                            <br />
                            <div className="point-line"></div>
                        </div>
                        <div className="edu-info-group">
                            <h2>Notre Christi Academy of the Philippines, Inc</h2>
                            <p className='edu-date'><b>2016 -2017</b></p>
                            <p className='edu-info-text'>........</p>
                        </div>
                    </div>

                    <div className="education-item-group">
                        <div className="point-div">
                            <div className='point-circle'></div>
                            <br />
                            <div className="point-line"></div>
                        </div>
                        <div className="edu-info-group">
                            <h2>Don Pablo Amisola Memorial School</h2>
                            <p className='edu-date'><b>2010 - 2016</b></p>
                            <p className='edu-info-text'>........</p>
                        </div>
                    </div>
                    
                </div>
                
                <hr />
                <div className="experience-title">
                    <img src={book2} alt="" width={"100px"} height={"100px"}/>
                    <h1 >My Experiences</h1>
                </div>
                <div className="experience-group">
                     <div className="education-item-group">
                    <div className="point-div">
                        <div className='point-circle'></div>
                        <br />
                        <div className="point-line"></div>
                    </div>
                    <div className="edu-info-group">
                        <h2>Metric name</h2>
                        <p className='edu-info-text'>...... </p>
                    </div>
                    </div>
                </div>
                    <br />
                    <h1 className="skill-title" >My Skills</h1>
                <div className="skill-card">
                    <div className="skill-item">
                        <div className="skill-text-group">
                            <p className='skill-item-title'>Web Development</p>
                            <p className='skill-WebDev-percent'>{webDev_percent}%</p>
                        </div>
                         <div className="skill-WebDev-level" style={{"--percent":`${webDev_percent}%`}}></div>
                    </div>
                    
                    <br />
                    <div className="skill-item">
                        <div className="skill-text-group">
                            <p className='skill-item-title'>App Developement</p>
                            <p className='skill-appDev-percent'>{appDev_percent}%</p>
                        </div>
                         <div className="skill-appDev-level" style={{"--percent":`${appDev_percent}%`}}></div>
                        <br />
                    </div>
                     <div className="skill-item">
                        <div className="skill-text-group">
                            <p className='skill-item-title'>Game Development</p>
                            <p className='skill-gameDev-percent'>{gameDev_percent}%</p>
                        </div> 
                        <div className="skill-gameDev-level" style={{"--percent":`${gameDev_percent}%`}}></div>
                    </div>
                    <br />
                     <div className="skill-item">
                        <div className="skill-text-group">
                            <p className='skill-item-title'>Web Design</p>
                            <p className='skill-webDesign-percent'>{webDesign_percent}%</p>
                        </div>
                        <div className="skill-webDesign-level" style={{"--percent":`${webDesign_percent}%`}}></div>
                    </div>
                    <br />
                </div>
         </div>
    );
    
}
export default Resume