import { useParams } from "react-router";

export const UserEditPage = () => {
  const { userId } = useParams();
  return <>user edit page {userId}</>;
};
