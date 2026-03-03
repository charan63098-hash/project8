import React from 'react'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      <nav className="bg-blue-700 p-4 text-white shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">
            University Attendance Portal
          </h1>
          <div className="text-right">
            <p className="font-semibold">Name: Charan Teja</p>
            <p>Register No: 2500031608</p>
            <p>Department: Computer Science</p>
          </div>
        </div>
      </nav>

      <div className="container mx-auto mt-10 px-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">
          Subject Attendance Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-green-200 p-6 rounded-xl shadow-md hover:scale-105 transition duration-300">
            <h3 className="text-lg font-bold mb-2">Data Structures</h3>
            <p className="text-3xl font-bold">85%</p>
            <p className="mt-2 text-sm">Above 75%</p>
          </div>

          <div className="bg-yellow-200 p-6 rounded-xl shadow-md hover:scale-105 transition duration-300">
            <h3 className="text-lg font-bold mb-2">Operating Systems</h3>
            <p className="text-3xl font-bold">72%</p>
            <p className="mt-2 text-sm">60–75%</p>
          </div>

          <div className="bg-red-200 p-6 rounded-xl shadow-md hover:scale-105 transition duration-300">
            <h3 className="text-lg font-bold mb-2">Database Systems</h3>
            <p className="text-3xl font-bold">55%</p>
            <p className="mt-2 text-sm">Below 60%</p>
          </div>

          <div className="bg-green-200 p-6 rounded-xl shadow-md hover:scale-105 transition duration-300">
            <h3 className="text-lg font-bold mb-2">Computer Networks</h3>
            <p className="text-3xl font-bold">90%</p>
            <p className="mt-2 text-sm">Above 75%</p>
          </div>

          <div className="bg-yellow-200 p-6 rounded-xl shadow-md hover:scale-105 transition duration-300">
            <h3 className="text-lg font-bold mb-2">Software Engineering</h3>
            <p className="text-3xl font-bold">65%</p>
            <p className="mt-2 text-sm">60–75%</p>
          </div>

        </div>
      </div>

    </div>
  )
}
