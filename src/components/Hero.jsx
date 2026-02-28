import React from "react";

const Hero = () => {
    return (<section className="hero h-140 m-4 relative bg-[url(https://plus.unsplash.com/premium_photo-1749494938374-129f78d3979d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] bg-cover rounded-4xl">
            <div className="center max-w-9xl px-4 pt-7 flex flex-col items-center gap-2 text-white">
            <h1 className="text-5xl text-center">Unleash Your Inner Champion Today.
                <br />
                All In One Place.
            </h1>
            <p className="text-xl text-center mb-4">
                Join the ultimate tennis experience -- where passion meets performance, 
                <br />
                and every swing brings you closer to victory.
            </p>
            <a className="btn px-4 py-1.5 bg-[#0D1A2D] font-light text-center rounded-4xl" href="/book">
                Start your own journey
            </a>
        </div>
        <div className="bottom px-8 pb-1 absolute bottom-6  left-0 w-full flex items-center justify-between  text-white">

            {/* Left Side */}
            <div className="flex items-center gap-2">
                <div>
                    <p className="text-sm">
                        Train with real professionals. <br />
                        Get the real results.
                    </p>
                </div>
                <div className="img flex items-center rounded-3xl bg-gray/20 backdrop-blur-sm">
                    <img className="h-10 w-10 py-0.5 object-cover rounded-full" src="https://plus.unsplash.com/premium_photo-1664369473300-092cc0178416?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                    <img className="h-10 w-10 py-0.5 object-cover rounded-full" src="https://plus.unsplash.com/premium_photo-1710911198591-856a56bf6a41?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                    <img className="h-10 w-10 py-0.5 object-cover rounded-full" src="https://plus.unsplash.com/premium_photo-1759736277683-1205d9024b52?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                </div>
            </div>

            {/*  Right Side*/}
            <nav>
                <ul className="flex gap-6 text-sm">
                    <li><a href="#" className="flex items-center gap-1 border-b">Instagram <i className="ri-arrow-right-up-long-line"></i></a></li>
                    <li><a href="#" className="flex items-center gap-1 border-b">Facebook <i className="ri-arrow-right-up-long-line"></i></a></li>
                    <li><a href="#" className="flex items-center gap-1 border-b">Tik Tok <i className="ri-arrow-right-up-long-line"></i></a></li>
                </ul>
            </nav>
        </div>

    </section>
)};

export default Hero;
