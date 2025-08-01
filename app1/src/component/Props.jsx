import { useState } from "react"
//import img1 from './images/img1.jpg'

//function Props(props){
function Props({img,name,course,Roll}){
  // console.log(props.name)
  return (
    <>
    {/* <img src={props.imgs} alt="" />
    <p>Name:{props.name}</p>
    <p>Course:{props.course}</p>
    <p> Roll:{props.Roll}</p> */}
    <img src={img} alt="" />
    <p>Name:{name}</p>
    <p>Course:{course}</p>
    <p> Roll:{Roll}</p> 
    </>
  )
}
export default Props
