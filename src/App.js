import Stepper from "./Components/Stepper";




const App = () => {

  const data=[
    {
      label:"Personal Info",
      content:<div> Personal Information </div>
    },
    {
      label:"Payment Info",
      content:<div> Payment Information </div>
    },
    {
      label:" Address",
      content:<div> Address Information </div>
    },
    {
      label:"Confirmation ",
      content:<div> Order Confirm </div>
    }
  ]
  return (
    <>

      <Stepper data={data} /> 
      

    </>
  )
}
export default App;