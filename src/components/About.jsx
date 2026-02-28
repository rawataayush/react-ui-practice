import React from "react";
import Icon from "../assets/tennis-court.svg?react";

const About = () => {
    return (
        <section className="about mt-10 mx-4 border-b border-gray-400">
            <div className="max w-9xl mx-auto px-6">

                {/* Top Intro */}
                <div className="mb-16 flex justify-between">
                    <span className="title py-1 px-2 h-fit border border-gray-300 rounded-2xl text-sm font-medium">
                        About Horizon
                    </span>

                    <h2 className="text-2xl font-medium max-w-3xl">
                        At Horizon, we don't just play tennis -- we live it. Since 2021, our club has been a home for players of all levels, from eager beginners to seasoned pros.
                    </h2>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-3 gap-10  mb-20">
                    <div className="card py-4 px-8 flex flex-col gap-4 rounded-3xl bg-[#0D1A2D] text-white">
                        <Icon className="w-10 h-10 text-white"  />
                        <p className="text-3xl font-light pr-10">
                            Professional hard courts with 
                            <span className="text-gray-400"> tournament-grade lighting & climate control -- play in 
                            </span> perfect conditions, in any season.
                        </p>
                        <div className="flex items-center gap-2.5">
                            <i className="text-5xl  text-blue-400 ri-toggle-fill"></i>
                            <span className="text-gray-400 text-xl">Game Mode</span>
                        </div>
                    </div>

                    <div className="card h-80 rounded-3xl overflow-hidden bg-[url(https://images.unsplash.com/photo-1660463532854-f887f2a6c674?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGVubmlzJTIwY29hY2h8ZW58MHx8MHx8fDA%3D)] bg-top">
                        <div className="h-full flex items-center justify-center">
                            <h5 className="px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg rounded-full text-xl font-light  text-white">
                                Private & Group Lessons
                            </h5>
                        </div>
                    </div>

                    <div className="card px-8 py-4 flex flex-col justify-between rounded-3xl p-8 bg-gray-100">
                        <div className="pr-20">
                            <h3 className="text-5xl font-medium">100+</h3>
                            <span className="text-xl">Pro Coaches</span>
                            <p className="pt-2 text-gray-400">Certified professionals ready to boost your game from first serve to tournament level.</p>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className="flex flex-col gap-2">
                                <span>Beginner</span>
                                <span>Intermediate</span>
                                <span>Advanced</span>
                            </div>
                            <div className="flex flex-col gap-2 text-blue-400">
                                <div className="flex gap-0.5">
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                </div>
                                <div className="flex gap-0.5">
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                </div>
                                <div className="flex gap-0.5">
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                    <i class="ri-checkbox-blank-circle-fill"></i>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 text-end">
                                <span>55</span>
                                <span>40</span>
                                <span>35</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Stats */}
                <div>
                    <div>
                        <p className="text-3xl text-center text-gray-600">A few more facts about us in numbers</p>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-7 text-center py-16">
                        <div>
                            <h3 className="text-4xl font-semibold">12 000+</h3>
                            <p className="text-gray-700">Hours of play annually</p>
                        </div>
                        <div>
                            <h3 className="text-4xl font-semibold">89%</h3>
                            <p className="text-gray-700">Player Retenion Rate</p>
                        </div>
                        <div>
                            <h3 className="text-4xl font-semibold">1,200+</h3>
                            <p className="text-gray-700">Active Members</p>
                        </div>
                        <div>
                            <h3 className="text-4xl font-semibold">125+</h3>
                            <p className="text-gray-700">Annual Tournaments</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
