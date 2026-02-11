import { Navigate } from 'react-router-dom';

type Props = {
  token: string | null;
  children: JSX.Element;
};

export const ProtectedRoute = ({ token, children }: Props) => {
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
