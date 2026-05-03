import { PlayCircle } from "lucide-react"

const lessons = [

"Intro",
"Setup",
"Components",
"State",
"Project"

]

function Sidebar(){

return(

<div className="bg-gray-100 dark:bg-gray-800 p-6">

<h2 className="font-bold mb-4">
Lessons
</h2>

<ul className="space-y-3">

{lessons.map((l,i)=>(

<li
key={i}
className="flex items-center gap-2 cursor-pointer"
>

<PlayCircle size={18}/>
{l}

</li>

))}

</ul>

</div>

)

}

export default Sidebar