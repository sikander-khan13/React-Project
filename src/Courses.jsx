import CourseCard from "./CourseCard";

const courses = [

{
title:"React for Beginners",
desc:"Learn React step by step",
img:"https://picsum.photos/400"
},

{
title:"DSA Mastery",
desc:"Learn Data Structures",
img:"https://picsum.photos/401"
},

]

function Courses(){

return(

<div className="max-w-7xl mx-auto py-20 grid md:grid-cols-3 gap-8">

{courses.map((course,i)=>(

<CourseCard key={i} course={course}/>

))}

</div>

)

}

export default Courses;