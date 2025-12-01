import React from "react";

export default function HelloCard ({name, cohort}){

    return(
       <div className="gradient-bg flex min-h-screen items-center justify-center from-blue-500 to-purple-600 p-8">
      <div className="max-w-xl transform rounded-lg bg-white p-8 shadow-lg transition duration-500 hover:scale-105">
        <h1 className="mb-4 animate-bounce text-center text-4xl font-bold text-gray-800">
          Hello {name}.  Welcome to the {cohort}th Cohort of Py50
        </h1>
        <p className="mb-6 rounded-md bg-amber-100 p-6 text-gray-600 text-center">
          Pioneer Yourself !!!
        </p>
        <div className="prose mt-6">
          <p>
            Welcome to the CS50 Advanced Web Development class! In this course,
            we’ll dive deep into React and explore how it powers modern, 
            interactive web applications. Paired with Tailwind CSS,
            you’ll learn to build beautiful, responsive interfaces using simple, 
            reusable components and utility-first styling.
          </p>
          <div className="prose mt-6"></div>
          <p>
            Get ready to unlock the full potential of these technologies 
            to create stunning web experiences. Along the way, tools like 
            Prettier will help keep your code clean, consistent, and easy to maintain.
             Let’s embark on this journey to level up your web development skills and 
             bring your ideas to life!
          </p>
        </div>
      </div>
    </div>
    )
}