import Sidebar from "./Sidebar"
import VideoPlayer from "./VideoPlayer"

function CoursePlayer(){

return(

<div className="grid md:grid-cols-4 min-h-screen">

<Sidebar/>

<div className="md:col-span-3 p-8">

<VideoPlayer/>

</div>

</div>

)

}

export default CoursePlayer