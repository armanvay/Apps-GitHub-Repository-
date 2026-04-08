import React, { useContext } from 'react';
import { GobalContext } from '../CustomHook/ContextApi';


const Installation = () => {
    const { inApps ,setInApps } = useContext(GobalContext);



    const handelDelat=(id)=>{
        const unApss =inApps.filter(app =>app.id != id);
        setInApps(unApss)

    }




  return (
    <div className="container mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {inApps.map((app) => (
        <div
          key={app.id}
          className="border rounded-2xl shadow-md p-5 bg-white"
        >
          <img
            src={app.image}
            alt={app.title}
            className="w-20 h-20 object-cover rounded-xl mx-auto"
          />

          <h2 className="text-xl font-bold text-center mt-4">
            {app.title}
          </h2>

          <p className="text-center text-gray-500">
            {app.companyName}
          </p>

          <div className="mt-4 space-y-2">
            <p>⭐ Rating: {app.ratingAvg}</p>
            <p>⬇ Downloads: {app.downloads}</p>
            <p>💾 Size: {app.size} MB</p>
          </div>
          <div className='flex justify-center '>
            <button onClick={()=>handelDelat(app.id)} className='btn font-bold hover:bg-red-500'>UnInstlal</button>
          </div>
        </div>
      ))}
    </div>
       
    );
};

export default Installation;