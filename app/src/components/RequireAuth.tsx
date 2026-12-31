import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useGetCurrentUserQuery } from "../redux/api/user";

// Only decides what to show. The API enforces the actual permissions.
const RequireAuth = ({
  adminOnly = false,
  children,
}: {
  adminOnly?: boolean;
  children: ReactNode;
}) => {
  const { data, error, isFetching } = useGetCurrentUserQuery();

  if (isFetching && !data) {
    return (
      <span className="loading loading-spinner loading-xl text-black mx-auto mt-20"></span>
    );
  }

  if (error) {
    const isSignedOut = "status" in error && error.status === 401;
    return <Navigate to={isSignedOut ? "/signin" : "/"} replace />;
  }

  if (adminOnly && data?.data.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RequireAuth;
