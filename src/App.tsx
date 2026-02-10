import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { CreateCustomer } from "./pages/CreateCustomer";
import { CreateAccount } from "./pages/CreateAccount";
import { Transactions } from "./pages/Transactions";
import { Statement } from "./pages/Statement";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create-customer" element={<CreateCustomer />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/statement" element={<Statement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
