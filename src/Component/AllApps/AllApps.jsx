import { useEffect, useState } from "react";
import ShowApp from "../Home/ShowApp";
import { RingLoader } from "react-spinners";

// const app=fetch('/data.json').then(res =>res.json())

const AllApps = () => {
    // const apps =use(app)

       const [allApps, setAllApps] = useState([]);
      const [loading, setLoading] = useState(true);
    
      useEffect(() => {
        fetch("./data.json")
          .then((res) => res.json())
          .then((data) => {
            setTimeout(() => {
                setAllApps(data);
                setLoading(false);
            }, 3500);
          });
      }, []);
    
      if (loading) {
        return (
          <div className="flex justify-center  items-center h-screen">
            <RingLoader color="#008000" size={200} />
          </div>
        );}
 
    return (
      <div className="grid md:grid-cols-3 gap-7 my-20 max-w-6xl mx-auto">
        {allApps.map((apps, i) => (
          <ShowApp key={i} apps={apps}></ShowApp>
        ))}
      </div>
    );
};

export default AllApps;