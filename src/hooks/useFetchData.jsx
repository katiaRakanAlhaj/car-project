// import React, { useEffect, useState } from "react";
// import instance from "../data/instance";

// const useFetchData = (url, id) => {
//   const [data, setData] = useState([]);
//   const [isLoading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const getData = async () => {
//     try {
//       setLoading(true);
//       await instance({
//         url: `${url}`,
//         method: "GET",
//       }).then((res) => {
//         setData(res.data);
//         setLoading(false);
//       });
//     } catch (e) {
//       setLoading(false);
//       setError(e);
//     }
//   };

//   useEffect(() => {
//     getData();
//   }, [url]);

//   return { getData, data, isLoading, error };
// };

// export default useFetchData;
import React, { useEffect, useState } from "react";
import instance from "../data/instance";

const useFetchData = (url, id) => {
  const [data, setData] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getData = async () => {
    try {
      setLoading(true);
      const res = await instance({
        url: `${url}`,
        method: "GET",
      });
      
      setData(res.data);
      setLoading(false);
    } catch (e) {
      setLoading(false);

      // Check if error response exists and status is 404
      if (e.response && e.response.status === 404) {
        setError("No data found");
      } else {
        setError(e.message || "An error occurred");
      }
    }
  };

  useEffect(() => {
    getData();
  }, [url]);

  return { getData, data, isLoading, error };
};

export default useFetchData;
