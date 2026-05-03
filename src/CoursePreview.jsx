import CourseCard from "./CourseCard"

const courses = [

{
title:"React Mastery",
desc:"Learn React step by step",
img:"https://picsum.photos/400"
},

{
title:"JavaScript Deep Dive",
desc:"Modern JS from beginner to advanced",
img:"https://picsum.photos/401"
},

{
title:"DSA for Interviews",
desc:"Master data structures and algorithms",
img:"https://picsum.photos/402"
}

]

function CoursePreview(){

return(

<section className="max-w-7xl mx-auto py-20 px-4">

<h2 className="text-3xl font-bold mb-10 text-center">
Popular Courses
</h2>

<div className="grid md:grid-cols-3 gap-8">

{courses.map((course,i)=>(
<CourseCard key={i} course={course}/>
))}

</div>

</section>

)

}

export default CoursePreview;