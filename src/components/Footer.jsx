import { Gauge } from 'lucide-react'
import React from 'react'

function Footer() {
  return (
    <footer class="bg-gray-100 border-t">
    <div class="max-w-7xl section-padding mx-auto px- py-12">
  
      {/* <!-- GRID --> */}
      <div class="grid grid-cols-1 md:grid-cols-2 ">
  
        {/* <!-- Column 1 — Brand --> */}
        <div className=''>
          <h2 class="text-2xl font-semibold text-blue-600 flex gap-3 "><Gauge className='relative top-[0.5px] size-7' />  DriveWell ™</h2>
          <p class="mt-4 text-gray-600 leading-relaxed w-[80%]">
            Your premier partner for seamless car rentals. Explore our diverse
            fleet and embark on unforgettable journeys with comfort and style.
          </p>
        </div>
  
        {/* <!-- Column 2 — Quick Links --> */}
        <div className='lg:flex lg::ml-20 -mt-2 gap-20'>
        <div>
          <h3 class="text-lg font-semibold mb-4">Quick Links</h3>
          <ul class="space-y-3 text-gray-600">
            <li><a href="#" class="hover:text-blue-600">Home</a></li>
            <li><a href="#" class="hover:text-blue-600">Fleet</a></li>
            <li><a href="#" class="hover:text-blue-600">Blog</a></li>
            <li><a href="#" class="hover:text-blue-600">About Us</a></li>
          </ul>
        </div>
  
        {/* <!-- Column 3 — Contact --> */}
        <div>
          <h3 class="text-lg font-semibold mb-4 ">Contact Us</h3>
          <ul class="space-y-4 text-gray-600">
            <li>📧 info@drivewell.com</li>
            <li>📞 +1 (555) 123-4567</li>
            <li>📍 123 Dream Drive, London, UK</li>
          </ul>
        </div>
   </div>
      </div>
  
    </div>
  </footer>
  
  )
}

export default Footer