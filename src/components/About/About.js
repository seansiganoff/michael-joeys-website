import React from 'react';
import './About.css';

const About = () => {
    

   


  return (
    <div>
        
        <div className="about">
            <div  className="about-us-text-container">

            
                <div className="about-banner ">ABOUT US</div>
                <p>
                    We have over 20 years experience in the auto body and paint industry, and started serving the New York area over 20 years ago, and we continue to do so!
                    <br /><br />
                    What sets us apart is our mobile service. We bring the body shop directly to you, eliminating the hassle of driving to a body shop and leaving your vehicle for days/weeks and having to get a rental car. 
                    Our mobile units are fully equipped to handle a wide range of repairs, from minor scratches and dents, to moderate damage and part replacement. 
                    Whether you're at home, work, or anywhere in between, we will come to your location and do the repairs on-site, saving you time and money and providing convenience that fits your busy schedule.
                    We know your time is valuable, so we make sure our team is always on time and do the repairs within the given time frame.
                    <br /><br />
                    
                    Call or text us now for a free estimate, and experience the convenience of our service. 
                    
                </p>
            
                </div>
        </div>
        
        <div  className="services-container">
            <div className="services-banner">
                    OUR SERVICES
            </div>
            <div className='services'>
                <div className='services-overlay'>
                <p>
                <b>Our Services Include:</b> <br /> <br />
                <ul style={{listStyleType: "disc", listStyle: 'inside'}}>
                <li>Dent Repair</li>
                <li>Scratch Repair</li>
                <li>Plastic bumper Repair</li>
                <li>Bumper alignment</li>
                <li>Crack Repair</li>
                <li>Hole Repair</li>
                <li>Fading Paint</li>
                
                </ul>
                <br /><br />
                <b>Add On Services: </b>Headlight Restoration - Cosmetic Rim Repair - Replacing Parts.  
                <br /> <br />
                
                <b className='service-we-dont-do'>Services We Do Not Offer: </b>Paintless Dent Repair (PDR) - Hail Damage Repair - Ding Repair.
            
                
                <br />
                
           </p>
            </div>
            </div>
        </div>
    </div>
  )
}

export default About