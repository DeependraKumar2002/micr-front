import { useEffect } from "react";
import { serverUrl } from "../App";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

const useCurrentUser = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token"); // 👈 get token from localStorage
        const result = await axios.get(serverUrl + "/api/user/currentuser", {
          headers: {
            Authorization: `Bearer ${token}`, // 👈 send token
          },
          withCredentials: true,
        });

        dispatch(setUserData(result.data));
      } catch (error) {
        console.log("Current user fetch error:", error.response?.data || error.message);
        dispatch(setUserData(null));
      }
    };

    fetchUser();
  }, [dispatch]);
};

export default useCurrentUser;
