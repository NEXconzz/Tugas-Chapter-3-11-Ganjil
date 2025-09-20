
"use client"


import { ButtonSuccess, ButtonWarning, ButtonDanger, ButtonSuccessOnline, ButtonDangerOnline, ButtonInfoOnline } from "../../components/button";


const TestButton = () => {
  return (
    <div className="m-10">
      <ButtonSuccess type="button" onClick={() => alert("Success button clicked!")}>
        Success Button
      </ButtonSuccess>
      <ButtonWarning type="button" className="ml-2" onClick={() => alert("Warning button clicked!")}>
        Warning Button
      </ButtonWarning>
      <ButtonDanger type="button" className="ml-2" onClick={() => alert("Danger button clicked!")}>
        Danger Button
      </ButtonDanger>
      <ButtonSuccessOnline type="button" className="ml-2" onClick={() => alert("Danger button clicked!")}>
        Success Online Butto
      </ButtonSuccessOnline>
      <ButtonDangerOnline type="button" className="ml-2" onClick={() => alert("Danger button clicked!")}>
        Danger Online Button
      </ButtonDangerOnline>
      <ButtonInfoOnline type="button" className="ml-2" onClick={() => alert("Info button clicked!")}>
        Info Online Button
      </ButtonInfoOnline>
    </div>
  )
}


export default TestButton;

