import './index.css'
import picture from './assets/icons of info/pic.png'
import facebook from './assets/social assets/facebook.png'
import insta from './assets/social assets/insta.png'
import x from './assets/social assets/x.png'

import email from './assets/icons of info/email.png'
import phone from './assets/icons of info/phone.png'
import calendar from './assets/icons of info/calendar.png'
import flag from './assets/icons of info/flag.png'

//TODO: Change Color of Icons, 
// ADD DARK & Light mode Option
function InfoCard(){
    
    return(
        <div className="informationCard">
            <div className="infoImgGroup">
                <div className="imgDiv">
                    <img src={picture} alt=""width={"170px"}height={"170px"}  />
                </div>
                <p className='nameTag'>Ian Harold Valderama</p>
                <div className="position">Web Developer</div>
            </div>
                <br />
                <br />
                <hr />
                <br />
                <br />
                <br />
            <div className="infoItem-Group">
                <div className ="infoItem" id="phoneDiv">
                    <img src={phone} alt="" width={"30px"}height={"30px"} />
                        <div className="textGroup">
                            <p className='infoTitle'>Phone</p>
                            <p className='infoContent'>(+63) 905320455</p>
                        </div>
                    </div>

                <div className ="infoItem" id="emailDiv">
                    <img src={email} alt="" width={"25px"}height={"25px"} />
                    <div className="textGroup">
                            <p className='infoTitle'>Email</p>
                            <p className='infoContent'>ian8harold@gmail.com</p>
                    </div>
                    </div>

                 <div className ="infoItem" id="birthdayDiv">
                    <img src={calendar} alt="" width={"30px"}height={"30px"} />
                        <div className="textGroup">
                            <p className='infoTitle'>Birthday</p>
                            <p className='infoContent'>October 8, 2005</p>
                        </div>
                    </div>

                    <div className ="infoItem" id="locationDiv">
                    <img src={flag} alt="" width={"30px"}height={"30px"} />
                        <div className="textGroup">
                            <p className='infoTitle'>Location</p>
                            <p className='infoContent'>Niugan Angat Bulacan, Philippines </p>
                        </div>
                    </div>

                    <div className="otherSocialsDiv">
                        <button><img src={facebook} alt="" width={"30px"}height={"30px"} title='Go to my Facebook'/></button>
                        <button><img src={x} alt="" width={"30px"}height={"30px"} title='Go to my X'/></button>
                        <button><img src={insta} alt="" width={"30px"}height={"30px"} title='Go to my Instagram'/></button>
                    </div>
            </div>
        </div>

    );
}

export default InfoCard;