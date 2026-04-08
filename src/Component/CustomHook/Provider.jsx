import React, { useState } from 'react';
import { GobalContext } from './ContextApi';

const Provider = ({children}) => {
 const [inApps, setInApps] = useState([]);


   const handelInstall = (data) => {
     setInApps([...inApps, data]);
     console.log("Click");
   };
   console.log(inApps);

const data = {
  inApps,
  setInApps,
  handelInstall,
};
    return (
        <div>
            <GobalContext.Provider value={data}>
                 {children}
            </GobalContext.Provider>
        </div>
    );
};

export default Provider;