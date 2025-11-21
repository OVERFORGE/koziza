import React from "react";

const page = () => {
  const projects = [
    {
      categoryName: "Video Tracking",
      projectList: [{ projectName: "", projectImage: "", links: [{}] }],
    },
  ];
  return (
    <div className="bg-bbg-pink min-h-screen font-pixelatedSmall ">
      <div className="mx-6 md:mx-25 pt-80">
        <h1 className="font-pixelatedLarge  text-3xl md:text-5xl lg:text-7xl text-center">
          PORTFOLIO
        </h1>
        <div className=""></div>
      </div>
    </div>
  );
};

export default page;
