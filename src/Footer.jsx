import { Facebook, Github, Twitter } from "lucide-react"

function Footer(){

return(

<footer className="bg-gray-900 text-white py-10">

<div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

<div>

<h2 className="text-xl font-bold">
EduLMS
</h2>

<p>Learn modern development skills.</p>

</div>

<div>

<h3 className="font-bold mb-2">
Billing
</h3>

<ul>

<li>Pricing</li>
<li>Refund Policy</li>

</ul>

</div>

<div>

<h3 className="font-bold mb-2">
Social
</h3>

<div className="flex gap-4">

<Facebook/>
<Twitter/>
<Github/>

</div>

</div>

</div>

<div className="text-center mt-10 text-gray-400">

© 2026 EduLMS. All rights reserved.

</div>

</footer>

)

}

export default Footer