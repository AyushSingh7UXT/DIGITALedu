import React from 'react'
import mentors from '../mentors'
import "../style/Mentors.css"
function Mentors() {
  return (
    <div className='mentors'>
      <h1>Our Mentors</h1>
      <div className='mentor-container'>
        {mentors.map((ele)=>{
           return <div className='mentor-card' key={ele.id}>
            <img src={ele.image}></img>
            <h2>{ele.name}</h2>
            <h3>{ele.designation}</h3>

            <div className='mentorcontent'>
                <p>Expertise: {ele.expertise}</p>
                <p>Expirence:{ele.experience}</p>
            </div>
            <p>{ele.description}</p>
           </div>
        })}
      </div>
    </div>
  )
}

export default Mentors
