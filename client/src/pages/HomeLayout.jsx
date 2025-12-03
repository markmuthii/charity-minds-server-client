import { Outlet } from "react-router";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { SideBar } from "../components/SideBar";
import React, { Fragment } from "react";

const HomeLayout = () => {
  return (
    <Fragment key={4}>
      <Header />
      <Outlet />
      <Footer />
    </Fragment>
  );
};

export { HomeLayout };
