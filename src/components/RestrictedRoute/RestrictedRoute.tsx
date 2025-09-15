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
  if (isLoggedIn) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
};

export default RestrictedRoute;
