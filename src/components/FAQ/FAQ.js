import React from 'react';
import './FAQ.css';







const FAQ = () => {

    


  return (
    <div className="faq-container" id="faq">
        <div className="faq-overlay">
            <div className="faq-header">FREQUENTLY ASKED QUESTIONS</div>
                <div className="faq ">
                    <div className="question-cards">
                        <h3 className='theme-color'><b>HOW DOES IT WORK?</b></h3>
                        <p>Give us a call or text us to setup a free estimate. 
                            Or, send us some picture's via text, and we will let you know what your options are and how much it will cost. 
                            If you want to proceed with the repairs, we will schedule a time and date that works for you and do the repairs right at your doorstep.</p>
                    </div>
                    <div className="question-cards">
                        <h3 className='theme-color'><b>HOW LONG WILL THE REPAIRS TAKE?</b></h3>
                <p>Most repairs are done the same day, in just a few hours!

                            <br />
                        </p>
                    </div>

                    <div className="question-cards">
                        <h3 className='theme-color'><b>CAN YOU COME TO MY HOUSE AND REPAIR MY VEHICLE?</b></h3>
                        <p>We are a mobile service. We will come to your house and repair your vehicle right in your driveway!</p>
                    </div>
                </div>
            
            </div>
        </div>
    
  )
}

export default FAQ