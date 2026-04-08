
import { useContext } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { GobalContext } from '../CustomHook/ContextApi';

const DetailsApp = () => {
        const app = useLoaderData();
        const {id}=useParams();
        // console.log(app)
        // console.log(id)
        
        const data =app.find(app =>app.id ==id);
        // console.log(data)
        
      
        const { handelInstall }=useContext(GobalContext)

      


        

         const { image, title, companyName, downloads, ratingAvg, reviews, size } =data;
    return (
      <div>
        <div className="container mx-auto border border-dashed border-sky-400 bg-gray-100 p-6 rounded-2xl shadow-md mt-20">
          <div className="flex items-center gap-8">
            <div className="w-40 h-40 flex items-center justify-center">
              <img
                src={image}
                alt={title}
                className="w-32 h-32 object-cover rounded-2xl"
              />
            </div>

            <div className="flex-1">
              <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
              <p className="text-gray-500 mt-1">
                Developed by{" "}
                <span className="text-purple-600 font-semibold">
                  {companyName}
                </span>
              </p>

              <div className="border-t my-5"></div>

              <div className="grid grid-cols-3 gap-8 mb-6">
                <div>
                  <p className="text-sm text-gray-500">Downloads</p>
                  <h3 className="text-4xl font-bold">{downloads}</h3>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Average Ratings</p>
                  <h3 className="text-4xl font-bold">{ratingAvg}</h3>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Reviews</p>
                  <h3 className="text-4xl font-bold">{reviews}</h3>
                </div>
              </div>

              <button
                onClick={()=>handelInstall(data)}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow"
              >
                Install Now ({size} MB)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
};

export default DetailsApp;