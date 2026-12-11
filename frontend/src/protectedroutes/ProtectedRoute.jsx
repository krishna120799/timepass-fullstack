import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";
import Loading from "../components/loading/Loading";

const ProtectedRoute = ({ children }) => {
  const [permission, setPermission] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const token = JSON.parse(localStorage.getItem("JWT_TOKEN"))

    if (!token) {
      setPermission(false);
      return () => controller.abort();
    }

    const verifyToken = async () => {
      try {
        const { data } = await axios.get(`https://timepass-fullstack-8qxu.vercel.app/v1/verify`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });
        setPermission(Boolean(data?.status));
      } catch (error) {
        if (!axios.isCancel(error)) {
          setPermission(false);
        }
      }
    };

    verifyToken();

    return () => controller.abort();
  }, []);

  if (permission === null) {
    return <Loading />;
  }

  return permission ? children : <Navigate to="/" replace />;
};

export default ProtectedRoute;