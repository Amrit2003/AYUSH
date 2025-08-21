import React from "react";

const About = () => {
  return (
    <div className="bg-gradient-to-br from-green-100 to-teal-200 min-h-screen py-16 px-8 flex flex-col items-center text-center">
      <h1 className="text-4xl font-semibold text-green-800 mb-4">About Us</h1>
      <p className="max-w-2xl text-lg text-gray-700 mb-8">
        The AYUSH Startup Registration Portal is an initiative by the Ministry
        of AYUSH to streamline the registration process for startups in
        Ayurveda, Yoga, Unani, Siddha, and Homeopathy. Our mission is to provide
        a simple, transparent, and user-friendly platform that supports
        innovative startups in their journey, fostering growth and integration
        within the healthcare ecosystem.
      </p>
      <p className="max-w-2xl text-lg text-gray-700">
        We strive to make the registration process accessible, efficient, and
        compliant with regulatory standards, enabling AYUSH startups to focus on
        delivering their solutions and contributing to a healthier future.
      </p>
    </div>
  );
};

export default About;
