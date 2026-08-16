import React, { useState } from "react";
const Stepper = ({ data }) => {

    const [currentStepper, setcurrentStepper] = useState(0);
    const handleNext = () => {
        if (currentStepper < data.length - 1) {
            setcurrentStepper(currentStepper + 1);
        }
    }
    const handleBack = () => {
        if (currentStepper > 0) {
            setcurrentStepper(currentStepper - 1)
        }
    }
    return (
        <>
            <div className="stepper-container">
                <div> {data.map(({ label, content }, index) => {
                    return <div className="stepper-info">
                        <div className={`stepper-count ${index <= currentStepper ? 'active' : ''}`}>  {index + 1}
                            {index < data.length - 1 ? <div className={`stepper-line ${index <= currentStepper - 1 ? 'active' : ''}`} > </div> : ''}
                        </div>
                        <div className="stepper-label"> {label} </div>
                    </div>
                })}
                </div>
                <div className="content"> {data[currentStepper].content}</div>

                <div className="button">
                    <button className="btn1" onClick={handleBack}>
                        Back
                    </button>
                    <button className="btn2" onClick={handleNext}>
                        Next
                    </button></div>
            </div>
        </>
    )
}
export default Stepper;