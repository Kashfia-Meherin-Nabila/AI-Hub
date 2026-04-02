import React, { use } from "react";
import ModelCard from "../ModelCard/ModelCard";

const Models = ({ modelPromise }) => {
  const models = use(modelPromise);
  console.log(models);

  return (
    <div className="py-20 container mx-auto space-y-5">
      <div className="text-center space-y-3">
        <h2 className="text-5xl font-bold">Choose Your AI Model</h2>
        <p className="text-lg text-gray-500">
          One subscription gives you all frontier models
        </p>
      </div>
      {/* models card */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-10 ">
        {models.map((model) => (
          <ModelCard model={model}/>
        ))}
      </div>
    </div>
  );
};

export default Models;
