// 'use client';
// // import axios from "axios";
// import { createContext, useContext, useState } from 'react';
// import data from '../data.json';

// const AppContext = createContext({
//     data: data,
// });

// export function AppWrapper({ children }: any) {
//     let [state] = useState({
//         data: data,
//     });
//     // const [loading, setLoading] = useState(true);
//     // const [error, setError] = useState(false);

//     // useEffect(() => {
//     //     (
//     //         async () => {
//     //             const headers = {
//     //                 'Content-Type': 'application/json',
//     //                 'api-key': '7wpty85e739cvohb40e615b0e23e9er7',
//     //             }
//     //             try {
//     //                 setLoading(true);
//     //                 // const response = await axios.get('http://api.nextedge.health/api/v1/events/kaeBaDaLmdAh_vAuNxF6a',{headers});
//     //                 const response =  axios.get('../Template1/data.json');
//     //                 console.log(response);
//     //                 // setFriends(response.data)
//     //                 setError(false);
//     //                 setLoading(false)
//     //             } catch (error) {
//     //                 setError(true);
//     //                 setLoading(false);
//     //             }
//     //         }
//     //     )(

//     //     )
//     // },[])

//     return <AppContext.Provider value={state}>{children}</AppContext.Provider>;
// }

// export function useAppContext() {
//     return useContext(AppContext);
// }
