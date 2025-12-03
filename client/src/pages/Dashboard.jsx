import { DashboardCards } from "../components/DashboardCards";
import { DashboardTable } from "../components/DashboardTable";
import { DashboardWelcome } from "../components/DashboardWelcome";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

const DashboardPage = () => {
  return (
    <>
      <DashboardWelcome />

      <DashboardCards />

      <DashboardTable />
    </>
  );
};

export { DashboardPage };
