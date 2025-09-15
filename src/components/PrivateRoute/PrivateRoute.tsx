import type { FC, ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface RestrictedRouteProps {
  children: ReactNode;
  redirectTo: string;
  isLoggedIn: boolean;
}

const RestrictedRoute: FC<RestrictedRouteProps> = ({
  children,
  redirectTo,
  isLoggedIn,
}) => {
  return isLoggedIn ? <Navigate to={redirectTo} /> : <>{children}</>;
};

export default RestrictedRoute;
