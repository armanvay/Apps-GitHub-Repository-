import React, {  useEffect, useState } from 'react';
import ShowApp from './ShowApp';
import { RingLoader } from 'react-spinners';


// const data =fetch("./data.json").then(res =>res.json())



const Home = () => {
    // const allApps =use(data)
    // console.log(allApps)
     const [allApps, setAllApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("./data.json")
      .then((res) => res.json())
      .then((data) => {
        setTimeout(() => {
            setAllApps(data);
            setLoading(false);
        }, 1500);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center  items-center h-screen">
        <RingLoader color="#008000" size={200} />
      </div>
    );}

    return (
      <>
      <div>
        <h2 className='text-center font-bold text-5xl mt-10'>Tending Apps</h2>
      </div>
        <div className="grid md:grid-cols-3 gap-7 my-20 max-w-6xl mx-auto">
          {allApps.slice(0, 9).map((apps, i) => (
            <ShowApp apps={apps} key={i}></ShowApp>
          ))}
        </div>
      </>
    );
};

export default Home;