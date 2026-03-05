import React from "react";

const Services = () => {
    return (
        <section>
            <div className="grid grid-cols-3 gap-10  mb-6 py-16 px-12">
                <div className="flex flex-col gap-6">
                    <span className="title w-fit py-1 px-2 h-fit border border-gray-300 rounded-2xl text-sm font-medium">Services</span>
                    <div>
                        <p className="text-3xl font-medium pr-10">Explore our full range of coaching, training, and tennis experience. From first serve to match point -- we've got the right program for you.</p>
                    </div>
                    <div>
                        <a className="px-4 py-1.5 bg-[#0D1A2D] text-white rounded-full" href="#">Explore More <i className="ri-arrow-right-up-long-line"></i></a>
                    </div>
                </div>

                <div className="flex flex-col justify-between py-4 px-8 bg-[url(https://plus.unsplash.com/premium_photo-1737843655415-d0f20e3425dd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] bg-cover rounded-3xl">
                    <div>
                        <span className= "px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg rounded-full text-base font-light  text-white">Training Programs</span>
                    </div>
                    <div className="flex items-center justify-between text-white">
                        <p className="w-1/2">Programs designed for all ages and abilities.</p>
                        <i className="p-1 w-11 h-11 text-3xl rounded-full bg-black text-center ri-arrow-right-up-long-line"></i>
                    </div>
                </div>

                <div>
                    <div className="rounded-3xl bg-[url(https://images.unsplash.com/photo-1759819599208-0b79a7f3f347?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] bg-bottom bg-cover">
                        <div className="h-41 rounded-2xl p-3 flex flex-col justify-between text-white">
                            <span className= "w-fit px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg rounded-full text-base font-light ">Court Access</span>
                            <p>Hourly Court Rental</p>
                        </div>
                    </div>
                    <div className="mt-7">
                        <p className="w-1/2">Step into a space built for players -- to grow, compete, and thrive.</p>
                        <div className="pt-5">
                        <i className="p-1 mr-2 text-2xl rounded-full border border-gray-400 ri-arrow-left-long-line"></i>
                        <i className="p-1 text-2xl rounded-full border border-gray-400 ri-arrow-right-long-line"></i>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
};

export default Services;
