// import React, { useState } from 'react'

//  function Formation() {

//     const[Message, setmessage] =useState('button was click')
//     const[inputValue, setinputValue] = useState('button was click')
//     const handlesubmit = (e) =>{
//         e.preventDefault()


//     //     const formElement=e.currentTarget
//     //     const formData=new FormData(formElement)
//     //     const userfirstname=formData.get('fistName')
//     //     const usersecondName=formData.get('secondName')
//     //     const userlastName=formData.get('LastName')
//     //     const userEmail=formData.get('Email')
//     //     const userPassword=formData.get('password')
//     //     const userGender=formData.get('Gender')
//     //    console.log(userfirstname)
//     //    console.log(usersecondName)
//     //    console.log(userlastName)
//     //    console.log(userPassword)
//     //    console.log(userEmail)

//     //     console.log(`this is ${usersecondName} password ${userEmail} with ${userPassword} and ${userGender} with ${userfirstname} ${userlastName}`)



//     const formElement=e.currentTarget;
//     const formData=new FormData(formElement)   
//     const userstate=formData.getAll('infor')
//     const AllData={
//         ...infor,
//         userstate
//     }
//     console.log(AllData, infor)


//     }
//   return (
//     <>
//     <h1>infor</h1>
//     <form onSubmit={handlesubmit}>
//         <div>
//             <h1>personal infor</h1>
//             <label htmlFor="fname">first Name</label>
//             <input type="text" name="fName" id="lname" /><br />
//         </div>
//         <div>
//             <label htmlFor="fname">Second Name</label>
//             <input type="text" name="fName" id="lname" /><br />
//         </div>
//         <div>
//             <label htmlFor="fname">Last Name</label>
//             <input type="text" name="fName" id="lname" />
//         </div>
//         <div>
//             <label htmlFor='fname'>Email</label>
//             <input type="text" name="fName" id="lname" />
//         </div>
//         <div>
//             <label htmlFor="fname">Password</label>
//             <input type="text" name="fName" id="lname" />
//         </div>
//         <div>
//             <h1>Gender</h1>
//             <label htmlFor="">male</label>
//             <input type="radio" name="fName" id="lname" />
//         </div>
//         <div>
//             <label htmlFor="fname">female</label>
//             <input type="radio" name="fName" id="lname" />
//         </div>
//         <h3>food menu</h3>
//         <input type="checkbox" name="fname" value='Rice' id="" />Rice<br />
//         <input type="checkbox" name="fname" value='Beans' id="" />Beans<br />
//         <input type="checkbox" name="fname" value='yam' id="" />Yam<br />
//         <input type="checkbox" name="fname" value='Potato' id="" />Potato<br />
//         <input type="checkbox" name="fname" value='Casava' id="" />Casava<br />
//         <h3>state</h3>
//    <select>
//     <option value='Nasarawa'>Nasarawa</option>
//     <option value='Enugu'>Enugu</option>
//     <option value='Benue'>Benue</option>
//     <option value='Lagos'>Lagos</option>
//     <option value='Kogi'>Kogi</option>
//     <option value='Niger'>Niger</option>
//     <option value='Kaduna'>Kaduna</option>
//     <option value='Niger'>Niger</option>
//     </select><br/>
//    <button>submite</button>


//         </form>
//         </>
//   )
// }
// export default Formation
