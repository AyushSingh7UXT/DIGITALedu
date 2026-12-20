import React from 'react'
import "../style/Courses.css"
import courses from "../courses";
function Courses() {
  return (
    <div className='courses'>

      <h3 className='headingcourse'>Our Courses</h3>
      <div className='course-content'>
      <h3>Explore Top Tech Courses at Digitaledu </h3>
      <p>Build skills. Grow your carrer. Stay ahead in tech world.</p>
      </div>
      <div className='coursecontainer'>
       {courses.map((ele) => {
        return (
       <div className="course-card" key={ele.id}>
      <img src={ele.image} alt={ele.name} />
      <h2>{ele.name}</h2>
      <p>{ele.description}</p>
      <p>Duration: {ele.duration}</p>

      <div className="course-student">
        <p>Students: {ele.students}</p>
        <p>Rating: ⭐ {ele.rating}</p>
      </div>

      <button>₹{ele.price} | Enroll Now</button>
      </div>
  );
})}
      </div>
    </div>
  )
}

export default Courses
