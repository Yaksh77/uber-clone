import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";

function UserLogout() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  axios
    .get(
      `${import.meta.env.VITE_BASE_URL}/user/logout`,
      { headers: { Authorization: `Bearer ${token}` } },
      { withCredentials: true }
    )
    .then((res) => {
      if (res.status === 200) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    });
  return <div></div>;
}

export default UserLogout;
