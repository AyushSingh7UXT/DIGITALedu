import React from 'react'
import companies  from '../companies'
import "../style/Placement.css"
function Placement() {
  return (
    <div className='placements'>
      <h3>Our Placement & Placement Partners</h3>
     <div className='placementcontent'>
      <h2>Turn Your Skills Into Career Opportunities.</h2>
      <p>Get industry-ready with practical training, expert mentorship and dedicated placement preparation.</p>
      <button>Explore Carrer Support</button>
      </div>
      <h3>Companies</h3>
      <div className='placementpartners'>
         {companies.map((ele)=>{
            return <img src={ele.logo} key={ele.id}></img>
         })}
      </div>
    </div>
  )
}

export default Placement
