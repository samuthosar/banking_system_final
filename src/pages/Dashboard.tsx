import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Wallet,
  ArrowLeftRight,
  DollarSign,
  UserPlus,
  CreditCard,
  FileText,
  ArrowDownLeft,
  ArrowUpRight,
  TrendingUp,
  Activity,
} from "lucide-react";
import { getDashboardStats } from "../store/bankStore";

export function Dashboard() {
  const [stats, setStats] = useState(getDashboardStats());

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(getDashboardStats());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const statCards = [
    {
      title: "Total Customers",
      value: stats.totalCustomers.toString(),
      icon: Users,
      gradient: "from-accent-primary to-purple-600",
      shadowColor: "shadow-accent-primary/20",
    },
    {
      title: "Total Accounts",
      value: stats.totalAccounts.toString(),
      icon: Wallet,
      gradient: "from-accent-secondary to-cyan-600",
      shadowColor: "shadow-accent-secondary/20",
    },
    {
      title: "Total Balance",
      value: `₹${stats.totalBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      gradient: "from-accent-green to-emerald-600",
      shadowColor: "shadow-accent-green/20",
    },
    {
      title: "Total Transactions",
      value: stats.totalTransactions.toString(),
      icon: ArrowLeftRight,
      gradient: "from-accent-orange to-orange-600",
      shadowColor: "shadow-accent-orange/20",
    },
  ];

  const quickActions = [
    { to: "/create-customer", icon: UserPlus, label: "Create Customer", desc: "Register new customer", color: "accent-primary" },
    { to: "/create-account", icon: CreditCard, label: "Create Account", desc: "Open bank account", color: "accent-secondary" },
    { to: "/transactions", icon: ArrowLeftRight, label: "Transactions", desc: "Deposit / Withdraw / Transfer", color: "accent-green" },
    { to: "/statement", icon: FileText, label: "Statement", desc: "Download statements", color: "accent-orange" },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Welcome Banner */}
      <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-primary/5" />
        <div className="absolute -bottom-12 right-20 h-40 w-40 rounded-full bg-accent-secondary/5" />
        <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-accent-green/3" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="h-4 w-4 text-accent-green" />
            <span className="text-xs font-medium text-accent-green">System Active</span>
          </div>
          <h1 className="text-3xl font-bold text-white">
            Welcome to <span className="text-gradient">Apmosys Banking</span>
          </h1>
          <p className="mt-2 text-dark-200 max-w-xl">
            Manage customers, accounts, and transactions from your centralized banking dashboard. 
            Get started by creating a customer or performing transactions.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.title}
            className="glass-card rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-dark-300 uppercase tracking-wider">{card.title}</p>
                <p className="mt-3 text-2xl font-bold text-white">{card.value}</p>
              </div>
              <div className={`rounded-xl bg-gradient-to-br ${card.gradient} p-3 shadow-lg ${card.shadowColor}`}>
                <card.icon className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-accent-green" />
              <span className="text-[10px] font-medium text-accent-green">Live</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className="glass-card rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:border-white/15 group"
            >
              <div className={`rounded-xl bg-${action.color}/10 p-3 w-fit mb-4 group-hover:bg-${action.color}/20 transition-all`}>
                <action.icon className={`h-5 w-5 text-${action.color}`} />
              </div>
              <h4 className="text-sm font-semibold text-white">{action.label}</h4>
              <p className="text-xs text-dark-300 mt-1">{action.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Recent Transactions */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
            <Link to="/statement" className="text-xs font-medium text-accent-primary hover:text-accent-primary/80 transition-colors">
              View All →
            </Link>
          </div>
          {stats.recentTransactions.length === 0 ? (
            <div className="text-center py-12">
              <ArrowLeftRight className="h-12 w-12 text-dark-400 mx-auto mb-3" />
              <p className="text-sm text-dark-300">No transactions yet</p>
              <p className="text-xs text-dark-400 mt-1">Perform your first transaction to see it here</p>
            </div>
          ) : (
            <div className="space-y-2">
              {stats.recentTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between rounded-xl p-3 hover:bg-white/[0.03] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className={`rounded-lg p-2 ${
                      tx.type === "Deposit" 
                        ? "bg-accent-green/10" 
                        : tx.type === "Withdraw" 
                        ? "bg-accent-red/10" 
                        : "bg-accent-blue/10"
                    }`}>
                      {tx.type === "Deposit" ? (
                        <ArrowDownLeft className="h-3.5 w-3.5 text-accent-green" />
                      ) : tx.type === "Withdraw" ? (
                        <ArrowUpRight className="h-3.5 w-3.5 text-accent-red" />
                      ) : (
                        <ArrowLeftRight className="h-3.5 w-3.5 text-accent-blue" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{tx.description}</p>
                      <p className="text-[10px] text-dark-400">
                        {tx.accountNumber} • {new Date(tx.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span className={`text-sm font-bold ${
                    tx.type === "Deposit" || (tx.type === "Transfer" && tx.amount > 0)
                      ? "text-accent-green" 
                      : "text-accent-red"
                  }`}>
                    {tx.amount > 0 ? "+" : ""}₹{Math.abs(tx.amount).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Customers */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold text-white">Recent Customers</h3>
            <Link to="/create-customer" className="text-xs font-medium text-accent-primary hover:text-accent-primary/80 transition-colors">
              Add New →
            </Link>
          </div>
          {stats.recentCustomers.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-dark-400 mx-auto mb-3" />
              <p className="text-sm text-dark-300">No customers yet</p>
              <p className="text-xs text-dark-400 mt-1">Create your first customer to get started</p>
            </div>
          ) : (
            <div className="space-y-2">
              {stats.recentCustomers.map((customer) => (
                <div
                  key={customer.customerId}
                  className="flex items-center justify-between rounded-xl p-3 hover:bg-white/[0.03] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 text-xs font-bold text-white">
                      {customer.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{customer.name}</p>
                      <p className="text-[10px] text-dark-400">{customer.customerId} • {customer.mobileNumber}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-accent-green bg-accent-green/10 px-2.5 py-1 rounded-full">
                    Active
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-accent-green/10 p-2.5">
              <ArrowDownLeft className="h-4 w-4 text-accent-green" />
            </div>
            <div>
              <p className="text-[10px] text-dark-400 uppercase tracking-wider">Total Deposits</p>
              <p className="text-lg font-bold text-accent-green">
                ₹{stats.totalDeposits.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-accent-red/10 p-2.5">
              <ArrowUpRight className="h-4 w-4 text-accent-red" />
            </div>
            <div>
              <p className="text-[10px] text-dark-400 uppercase tracking-wider">Total Withdrawals</p>
              <p className="text-lg font-bold text-accent-red">
                ₹{stats.totalWithdrawals.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-accent-blue/10 p-2.5">
              <ArrowLeftRight className="h-4 w-4 text-accent-blue" />
            </div>
            <div>
              <p className="text-[10px] text-dark-400 uppercase tracking-wider">Total Transfers</p>
              <p className="text-lg font-bold text-accent-blue">
                ₹{stats.totalTransfers.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
