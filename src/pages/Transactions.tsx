import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeftRight,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
  Wallet,
  Send,
  X,
  Sparkles,
} from "lucide-react";
import {
  deposit,
  withdraw,
  transfer,
  getAccountByNumber,
  type Transaction,
} from "../store/bankStore";

type TabType = "deposit" | "withdraw" | "transfer";

export function Transactions() {
  const [activeTab, setActiveTab] = useState<TabType>("deposit");

  // Common fields
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  // Transfer specific
  const [toAccountNumber, setToAccountNumber] = useState("");

  // Status
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<Transaction | null>(null);

  const resetForm = () => {
    setAccountNumber("");
    setAmount("");
    setDescription("");
    setToAccountNumber("");
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!accountNumber.trim()) {
      setError("Account number is required");
      return;
    }
    if (!amount.trim() || parseFloat(amount) <= 0) {
      setError("Enter a valid amount");
      return;
    }

    const acc = getAccountByNumber(accountNumber.trim());
    if (!acc) {
      setError("Account not found. Please check the account number.");
      return;
    }

    const amountNum = parseFloat(amount);

    if (activeTab === "deposit") {
      const result = deposit(accountNumber.trim(), amountNum, description || "Cash Deposit");
      if (result) {
        setLastTransaction(result);
        setShowSuccess(true);
        resetForm();
      } else {
        setError("Deposit failed. Please try again.");
      }
    } else if (activeTab === "withdraw") {
      const result = withdraw(accountNumber.trim(), amountNum, description || "Cash Withdrawal");
      if (typeof result === "string") {
        setError(result);
      } else {
        setLastTransaction(result);
        setShowSuccess(true);
        resetForm();
      }
    } else if (activeTab === "transfer") {
      if (!toAccountNumber.trim()) {
        setError("Destination account number is required");
        return;
      }
      const result = transfer(
        accountNumber.trim(),
        toAccountNumber.trim(),
        amountNum,
        description || `Transfer to ${toAccountNumber.trim()}`
      );
      if (typeof result === "string") {
        setError(result);
      } else {
        setLastTransaction(result);
        setShowSuccess(true);
        resetForm();
      }
    }
  };

  const tabs: { key: TabType; label: string; icon: React.ElementType; gradient: string; desc: string }[] = [
    { key: "deposit", label: "Deposit", icon: ArrowDownLeft, gradient: "from-accent-green to-emerald-600", desc: "Add money to account" },
    { key: "withdraw", label: "Withdraw", icon: ArrowUpRight, gradient: "from-accent-red to-rose-600", desc: "Withdraw from account" },
    { key: "transfer", label: "Transfer", icon: ArrowLeftRight, gradient: "from-accent-blue to-blue-600", desc: "Send to another account" },
  ];

  const currentTab = tabs.find(t => t.key === activeTab)!;

  const quickAmounts = [500, 1000, 2000, 5000, 10000, 25000];

  return (
    <div className="max-w-3xl mx-auto animate-slide-up">
      {/* Tab Selection */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              setActiveTab(tab.key);
              setError("");
            }}
            className={`glass-card rounded-2xl p-5 text-center transition-all duration-300 ${
              activeTab === tab.key
                ? "ring-2 ring-white/20 border-white/15 scale-[1.02]"
                : "opacity-60 hover:opacity-80"
            }`}
          >
            <div className={`mx-auto rounded-xl bg-gradient-to-br ${tab.gradient} p-3 w-fit mb-3 shadow-lg ${
              activeTab === tab.key ? "shadow-lg" : "shadow-none"
            }`}>
              <tab.icon className="h-5 w-5 text-white" />
            </div>
            <p className="text-sm font-semibold text-white">{tab.label}</p>
            <p className="text-[10px] text-dark-400 mt-0.5">{tab.desc}</p>
          </button>
        ))}
      </div>

      {/* Transaction Form */}
      <div className="glass-card rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className={`rounded-xl bg-gradient-to-br ${currentTab.gradient} p-3 shadow-lg`}>
            <currentTab.icon className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{currentTab.label} Money</h3>
            <p className="text-xs text-dark-300">{currentTab.desc}</p>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-xl bg-accent-red/5 border border-accent-red/15 p-4 animate-slide-up">
            <AlertCircle className="h-4 w-4 text-accent-red shrink-0" />
            <p className="text-sm text-accent-red">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Source Account */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
              <Wallet className="h-3.5 w-3.5 text-dark-300" />
              {activeTab === "transfer" ? "From Account Number" : "Account Number"} <span className="text-accent-red">*</span>
            </label>
            <input
              type="text"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="Enter account number"
              className="w-full rounded-xl bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder-dark-400 outline-none border border-white/[0.08] focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/30 transition-all font-mono tracking-wider"
            />
          </div>

          {/* To Account (Transfer only) */}
          {activeTab === "transfer" && (
            <div className="animate-slide-up">
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
                <Send className="h-3.5 w-3.5 text-dark-300" />
                To Account Number <span className="text-accent-red">*</span>
              </label>
              <input
                type="text"
                value={toAccountNumber}
                onChange={(e) => setToAccountNumber(e.target.value)}
                placeholder="Enter destination account number"
                className="w-full rounded-xl bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder-dark-400 outline-none border border-white/[0.08] focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/30 transition-all font-mono tracking-wider"
              />
            </div>
          )}

          {/* Amount */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
              <IndianRupee className="h-3.5 w-3.5 text-dark-300" />
              Amount <span className="text-accent-red">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-dark-300">₹</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
                className="w-full rounded-xl bg-white/[0.04] pl-11 pr-4 py-4 text-xl font-bold text-white placeholder-dark-400 outline-none border border-white/[0.08] focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/30 transition-all"
              />
            </div>

            {/* Quick Amounts */}
            <div className="flex flex-wrap gap-2 mt-3">
              {quickAmounts.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val.toString())}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all border ${
                    amount === val.toString()
                      ? "bg-accent-primary/15 text-accent-primary border-accent-primary/25"
                      : "bg-white/[0.03] text-dark-200 border-white/[0.06] hover:bg-white/[0.06]"
                  }`}
                >
                  ₹{val.toLocaleString("en-IN")}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
              Description (Optional)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                activeTab === "deposit" ? "e.g., Cash Deposit" :
                activeTab === "withdraw" ? "e.g., ATM Withdrawal" :
                "e.g., Rent Payment"
              }
              className="w-full rounded-xl bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder-dark-400 outline-none border border-white/[0.08] focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/30 transition-all"
            />
          </div>

          {/* Summary */}
          {amount && parseFloat(amount) > 0 && (
            <div className={`rounded-xl p-5 border animate-slide-up ${
              activeTab === "deposit" ? "bg-accent-green/5 border-accent-green/10" :
              activeTab === "withdraw" ? "bg-accent-red/5 border-accent-red/10" :
              "bg-accent-blue/5 border-accent-blue/10"
            }`}>
              <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
                activeTab === "deposit" ? "text-accent-green" :
                activeTab === "withdraw" ? "text-accent-red" :
                "text-accent-blue"
              }`}>Transaction Summary</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-dark-300">Type</span>
                  <span className="text-white font-medium capitalize">{activeTab}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-dark-300">Account</span>
                  <span className="text-white font-medium font-mono">{accountNumber || "—"}</span>
                </div>
                {activeTab === "transfer" && (
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-300">To Account</span>
                    <span className="text-white font-medium font-mono">{toAccountNumber || "—"}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm border-t border-white/5 pt-2">
                  <span className="text-dark-200 font-semibold">Amount</span>
                  <span className={`text-lg font-bold ${
                    activeTab === "deposit" ? "text-accent-green" :
                    activeTab === "withdraw" ? "text-accent-red" :
                    "text-accent-blue"
                  }`}>
                    {activeTab === "deposit" ? "+" : "-"}₹{parseFloat(amount).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className={`w-full flex items-center justify-center gap-3 rounded-xl px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:opacity-90 hover:shadow-xl active:scale-[0.98] ${
              activeTab === "deposit" ? "bg-gradient-to-r from-accent-green to-emerald-600 hover:shadow-accent-green/20" :
              activeTab === "withdraw" ? "bg-gradient-to-r from-accent-red to-rose-600 hover:shadow-accent-red/20" :
              "bg-gradient-to-r from-accent-blue to-blue-600 hover:shadow-accent-blue/20"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            {activeTab === "deposit" ? "Deposit Now" :
             activeTab === "withdraw" ? "Withdraw Now" :
             "Transfer Now"}
          </button>
        </form>
      </div>

      {/* Success Popup */}
      {showSuccess && lastTransaction && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setShowSuccess(false)} />
          <div className="relative w-full max-w-md rounded-2xl bg-dark-700 border border-white/10 p-8 shadow-2xl animate-scale-in">
            <button
              onClick={() => setShowSuccess(false)}
              className="absolute top-4 right-4 rounded-lg p-1.5 text-dark-300 hover:text-white hover:bg-white/5 transition-all"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex justify-center mb-6">
              <div className="rounded-full bg-accent-green/10 p-4">
                <div className="rounded-full bg-accent-green/20 p-3">
                  <CheckCircle2 className="h-10 w-10 text-accent-green" />
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-white text-center mb-2">
              Transaction Successful!
            </h3>
            <p className="text-sm text-dark-300 text-center mb-6">
              Your {lastTransaction.type.toLowerCase()} has been processed
            </p>

            <div className="rounded-xl bg-dark-800 border border-white/10 p-5 mb-6">
              <div className="text-center mb-4">
                <p className="text-xs text-dark-400 uppercase tracking-wider mb-1">Amount</p>
                <p className={`text-3xl font-bold ${
                  lastTransaction.type === "Deposit" || lastTransaction.amount > 0
                    ? "text-accent-green" : "text-accent-red"
                }`}>
                  {lastTransaction.amount > 0 ? "+" : ""}₹{Math.abs(lastTransaction.amount).toLocaleString("en-IN")}
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-white/5">
                <div className="flex justify-between text-sm">
                  <span className="text-dark-400">Transaction ID</span>
                  <span className="text-white font-mono text-xs">{lastTransaction.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-dark-400">Type</span>
                  <span className="text-white font-medium">{lastTransaction.type}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-dark-400">Account</span>
                  <span className="text-white font-mono">{lastTransaction.accountNumber}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-dark-400">Updated Balance</span>
                  <span className="text-accent-green font-bold">₹{lastTransaction.balance.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowSuccess(false)}
              className="w-full rounded-xl bg-accent-green/10 border border-accent-green/20 px-6 py-3 text-sm font-semibold text-accent-green transition-all hover:bg-accent-green/20"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
