import React from "react";
import "../styles/form.css";
import { useForm } from "react-hook-form";
import initialValues from "../../../utils/form/formInitialValues";
import useProducts from "../../../store/useProducts";
import { useNavigate } from "react-router";
import Holograms from "../../shared/components/effects/Holograms";
import CyberLines from "../../shared/components/effects/CyberLines";
import cyberLinesList from "../../../utils/effects/cyberLinesList";
import hologramsList from "../../../utils/effects/hologramsList";
import Inputs from "../components/Inputs";
import inputsList from "../../../utils/form/InputsList";
function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: initialValues,
  });
  let navigate = useNavigate()
let {products,setProducts}= useProducts()
  function handleForm(data) {
   setTimeout(()=>{
    setProducts([...products,data])
   },1000)
   reset(initialValues)
   alert("your product added succesfully")
   navigate("/home")
  }

  return (
    <>
     

      <div className="floating-elements" id="floatingElements" />

      <Holograms hologramsList={hologramsList}></Holograms>

     
      <CyberLines cyberLinesList={cyberLinesList}></CyberLines>

      <div className="form-container">
        <div className="form-title">
          <h2>Add New Food Item</h2>
        </div>

        <form id="foodForm" onSubmit={handleSubmit(handleForm)}>
         
          <Inputs register={register} errors={errors} data={inputsList}/>

         

         

          <div className="form-actions">
           
            <button
              type="button"
              className="btn btn-reset"
              onClick={() => reset(initialValues)}
            >
              <i className="fas fa-undo"></i>
              Reset Form
            </button>

            <button type="submit" className="btn btn-submit">
              <i className="fas fa-plus-circle"></i>
              Add Food Item
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Form;
