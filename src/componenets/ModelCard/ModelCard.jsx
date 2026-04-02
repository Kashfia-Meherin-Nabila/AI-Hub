import React from 'react';
import { useState } from 'react';

const ModelCard = ({model}) => {

  const [isSubscribed, setIsSubscribed]= useState(false)

  const handleSubScription = () =>{
    setIsSubscribed(true)
  }
    return (
        <div className="p-15 shadow-lg border-gray-50 space-y-5 rounded-2xl">
            <div className="flex justify-center">
              <img className="h-40 w-40 object-contain" src={model.image} alt="" />
            </div>
            <div className="space-y-5">
              <h3 className="text-3xl font-bold">{model.title}</h3>
              <p>{model.description}</p>
              <div className="text-2xl font-semibold">
                ${model.price}/month
              </div>
              <button 
              type="button"
              onClick={handleSubScription }
              disabled={isSubscribed}
               className={`btn w-full rounded-2xl py-4 text-base transition-all text-white
               ${isSubscribed 
      ? 'bg-gray-400 cursor-not-allowed' 
      : 'bg-red-500 hover:bg-red-600 active:bg-red-700'
    }
               `}>{isSubscribed ?"Subscribed" : "Subscribe Now"}</button>
            </div>
          </div>
    );
};

export default ModelCard;