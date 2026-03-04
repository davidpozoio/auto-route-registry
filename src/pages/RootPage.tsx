import { Link, Outlet } from "react-router";

export const obj = {
  message: "Hello world",
};

export const TestPage = () => {
  console.log("hello world");
  return (
    <>
      <header>
        New page {obj.message} <Link to={"/adminPanel/users"}>link</Link>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
};
