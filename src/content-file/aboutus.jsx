
import '../index.css'

import webIcon from '../assets/icons of info/web.png'
import webDesign from '../assets/icons of info/webDesign.png'
import game from '../assets/icons of info/game.png'
import appDevIcon from '../assets/icons of info/appDev.png'

import exImg from '../assets/johnDoes.png'
import exBrand from '../assets/JB.png'
function About(){
    return(
         <div className="contentCard-container">
             
            <h1 className='content-title'>About me</h1>
            <div className="line"></div>
            <p className='content-about-title'>I’m Ian Harold a Filipino and student at Bulacan State University. 
                While I may not consider myself the most academically 
                outstanding, I have a strong passion for learning new 
                and exciting things. My dream is to build a 
                career where I can help others pursue what they truly love.</p>

                <h1 className='content-sub-title'>What I'm Doing</h1>

                <div className="doing-group">
                    <div className="doing-Item" title='Click for more Details'>
                        <img src={webIcon} alt="" width={"70px"} height={"70px"} />
                        <div className="content-textGroup">
                            <h2>Web Development</h2>
                            <p className='content-text'>Learning and making high level Websites</p>
                        </div>
                    </div>
                     <div className="doing-Item">
                        <img src={webDesign} alt="" width={"70px"} height={"70px"} title='Click for more Details'/>
                          <div className="content-textGroup">
                            <h2>Web Design</h2>
                            <p className='content-text'>Building and designing modern, high-quality websites.</p>
                          </div>
                    </div>
                     <div className="doing-Item">
                        <img src={game} alt="" width={"70px"} height={"70px"} title='Click for more Details'/>
                          <div className="content-textGroup">
                            <h2>Game Development</h2>
                            <p className='content-text'>Practicing and learning to play songs with ease.</p>
                        </div>
                    </div>
                    <div className="doing-Item">
                        <img src={appDevIcon} alt="" width={"70px"} height={"70px"} title='Click for more Details' />
                        <div className="content-textGroup">
                            <h2>App Developement</h2>
                            <p className='content-text'>Learning Android Studio to build something useful.</p>
                        </div>
                    </div>
                
                </div>
                <h1 className='content-sub-title'>Testimonials</h1>
                <div className="testimonial-group">
                    
                    <div className="testimonial-outer-item">
                        <div className="testimonial-img">
                             <img src={exImg} alt="" width={"100px"} height={"100px"}/>
                        </div>
                            <h3>John Doe</h3>
                            <p>Great Guy, Always on time when shit needs to be done</p>
                    </div>
                      <div className="testimonial-outer-item">
                        <div className="testimonial-img">
                             <img src={exImg} alt="" width={"100px"} height={"100px"}/>
                        </div>
                            <h3>John Doe</h3>
                            <p>Great Guy, Always on time when shit needs to be done
                                Great Guy, Always on time when shit needs to be done
                                Great Guy, Always on time when shit needs to be done
                                Great Guy, Always on time when shit needs to be done
                                Great Guy, Always on time when shit needs to be done
                            </p>
                    </div>
                     <div className="testimonial-outer-item">
                        <div className="testimonial-img">
                             <img src={exImg} alt="" width={"100px"} height={"100px"}/>
                        </div>
                            <h3>John Doe</h3>
                            <p>Great Guy, Always on time when shit needs to be done</p>
                    </div>
                     <div className="testimonial-outer-item">
                        <div className="testimonial-img">
                             <img src={exImg} alt="" width={"100px"} height={"100px"}/>
                        </div>
                            <h3>John Doe</h3>
                            <p>Great Guy, Always on time when shit needs to be done</p>
                    </div>

                    
                   
                    
                </div>
                 <h1 className='content-sub-title'>Clients</h1>
                <div className="clients-group">
                    <div className="client-logo-div">
                        <img src={exBrand} alt=""  title='Brand name'/>
                    </div>
                    <div className="client-logo-div">
                        <img src={exBrand} alt="" title='Brand name'/>
                    </div>
                    <div className="client-logo-div">
                        <img src={exBrand} alt="" title='Brand name' />
                    </div>
                    <div className="client-logo-div">
                        <img src={exBrand} alt="" title='Brand name'  />
                    </div>
                    <div className="client-logo-div">
                        <img src={exBrand} alt=""  title='Brand name'/>
                    </div>
                    <div className="client-logo-div">
                        <img src={exBrand} alt="" title='Brand name' />
                    </div>
                    <div className="client-logo-div">
                        <img src={exBrand} alt="" title='Brand name'/>
                    </div>
                </div>
                
        </div>
    );
}

export default About