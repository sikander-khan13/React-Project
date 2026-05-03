import { Link } from "react-router-dom"

function CourseCard({course}){

return(

<div className="shadow rounded overflow-hidden hover:scale-105 transition">

<img src={course.img}/>

<div className="p-4">

<h3 className="text-xl font-bold">
{course.title}
</h3>

<p className="text-gray-500">
{course.desc}
</p>

<Link
to="/course-player"
className="text-purple-600"
>

Start Course

</Link>

</div>

</div>

)

}

export default CourseCard