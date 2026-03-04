


import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import api from "../utils/api";
import { logout } from "../redux/slices/userAuthSlice";
import { triggerBannedModal } from "../redux/slices/uiSlice";
import { fetchCart } from "../redux/slices/cartSlice";

export const useAuthCheck = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { token, isAuthenticated } = useSelector((state) => state.userAuth);

  useEffect(() => {
    const checkAuth = async () => {
      if (!isAuthenticated || !token) return;

      try {
        await api.get("/api/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        
        
        dispatch(fetchCart());
      } catch (error) {
        if (error.response) {
            if (error.response.status === 403) {
                 dispatch(triggerBannedModal());
                 dispatch(logout());
            } else if (error.response.status === 401) {
                 dispatch(logout());
            }
        }
      }
    };

    checkAuth();
  }, [location.pathname, isAuthenticated, token, dispatch]);
};
