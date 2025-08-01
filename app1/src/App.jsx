import { useState } from 'react'
import stu1 from './component/Destructuring'
//import Form from './component/Form'
// import Formation from './component/formation'
// import Toggle from './component/Toggle'
// import Formelement from './component/Formelement'
// import ReadingList from './component/ReadingList'
//import Revision from './component/Revision'
 import Props from './component/Props'
//  import img1 from './component/images/img1.jpg'
// import img3 from './component/images/img4.jpg'
// import img4 from './component/images/img3.jpg'
// import img2 from './component/images/img2.jpg'




 function App() {
//   const stu1=[
//     {
//       img: img1,
//       name: 'john',
//       course: 'javascrip',
//       Role: 'IT'
//     },
//    {
//       img: img3,
//       name: 'prince',
//       course: 'data analyst',
//       Role: 'Css'
//     },
//     {
//       img: img4,
//       name: 'james',
//       course: 'web developer',
//       Role: 'back end'
//     },
//     {
//       img: img2,
//       name: 'prince',
//       course: 'cyber security',
//       Role: 'researcher'
//     },
//       {
//         img: img1,
//         name: 'jerry',
//         course: 'web developer',
//         Role: 'front end'
//       },
//       {
//         img: img4,
//         name: 'Joshua',
//         course: 'Data analyst',
//         Role: 'web analyst'  
//     }
   //]
  return (
    <>
    {/* <Formelement/>
    <Toggle/>
    <Formation/>
    <ReadingList/> */}
    {/* <Revision/>
    <Revision/>
    <Revision/>
    <Revision/> */}
    {/* <Props name={stu1.name} course={stu1.course}/>
    <Props name={stu1.name} course={stu1.course}/>
    <Props name={stu1.name} course={stu1.course}/> */}
    {/* <Form/> */}

    {
      stu1.map((user)=>{
       return <Props img={user.img} name={user.name} course={user.course} Roll={user.Role}/>
      })
    }

    {/* <Props img={stu1.img3} name={stu1.name} course={stu1.course} Roll={stu1.Roll}/>
    <Props img={stu1.img4} name={stu1.name} course={stu1.course} Roll={stu1.Roll}/> */}

    {/* <Props imgs={stu1.img} name={stu1.name} course={stu1.course} Roll={stu1.Role}/>
    <Props imgs={stu1.img} name={stu1.name} course={stu1.course} Roll={stu1.Role}/>
    <Props imgs={stu1.img} name={stu1.name} course={stu1.course} Roll={stu1.Role}/> */}
    </>
  )
}

export default App
