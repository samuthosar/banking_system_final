import { useState } from "react";
import {
  Search,
  Wallet,
  User,
  Phone,
  Mail,
  CreditCard,
  Calendar,
  Users,
  IndianRupee,
  CheckCircle2,
  X,
  Sparkles,
  Copy,
  Check,
  AlertCircle,
  ChevronDown,
  Loader2,
} from "lucide-react";
import { getCustomerById, createAccount, type Customer, type Account } from "../store/bankStore";

export function CreateAccount() {
  const [customerId, setCustomerId] = useState("");
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [customerNotFound, setCustomerNotFound] = useState(false);
  const [searching, setSearching] = useState(false);

  const [accountType, setAccountType] = useState("Savings");
  const [initialAmount, setInitialAmount] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [showPopup, setShowPopup] = useState(false);
  const [createdAccount, setCreatedAccount] = useState<Account | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSearch = () => {
    if (!customerId.trim()) return;
    setSearching(true);
    setCustomerNotFound(false);
    setCustomer(null);

    // Simulate API call delay
    setTimeout(() => {
      const found = getCustomerById(customerId.trim());
      if (found) {
        setCustomer(found);
        setCustomerNotFound(false);
      } else {
        setCustomerNotFound(true);
      }
      setSearching(false);
    }, 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!customer) newErrors.customer = "Please search for a valid customer first";
    if (!initialAmount.trim()) newErrors.initialAmount = "Initial amount is required";
    else if (parseFloat(initialAmount) < 0) newErrors.initialAmount = "Amount cannot be negative";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !customer) return;

    const account = createAccount({
      customerId: customer.customerId,
      accountType,
      initialAmount: parseFloat(initialAmount) || 0,
    });

    if (account) {
      setCreatedAccount(account);
      setShowPopup(true);
      setCustomerId("");
      setCustomer(null);
      setInitialAmount("");
      setAccountType("Savings");
      setErrors({});
    }
  };

  const handleCopy = () => {
    if (createdAccount) {
      navigator.clipboard.writeText(createdAccount.accountNumber).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const quickAmounts = [500, 1000, 5000, 10000, 25000, 50000];

  return (
    <div className="max-w-3xl mx-auto animate-slide-up">
      {/* Header */}
      <div className="glass-card rounded-2xl p-8 mb-6 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-secondary/5" />
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent-primary/5" />
        <div className="relative flex items-center gap-4">
          <div className="rounded-xl bg-gradient-to-br from-accent-secondary to-cyan-600 p-4 shadow-lg shadow-accent-secondary/20">
            <Wallet className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Create Bank Account</h2>
            <p className="text-sm text-dark-300">Enter Customer ID to fetch details and create a new account</p>
          </div>
        </div>
      </div>

      {/* Step 1: Customer ID Search */}
      <div className="glass-card rounded-2xl p-8 mb-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-primary/15 text-xs font-bold text-accent-primary">1</div>
          <h3 className="text-base font-semibold text-white">Search Customer</h3>
        </div>

        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={customerId}
              onChange={(e) => {
                setCustomerId(e.target.value.toUpperCase());
                setCustomerNotFound(false);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Enter Customer ID (e.g., CUS1001)"
              className="w-full rounded-xl bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder-dark-400 outline-none border border-white/[0.08] focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/30 transition-all font-mono tracking-wider"
            />
          </div>
          <button
            type="button"
            onClick={handleSearch}
            disabled={searching || !customerId.trim()}
            className="rounded-xl bg-gradient-to-r from-accent-primary to-purple-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-accent-primary/15 flex items-center gap-2"
          >
            {searching ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            Search
          </button>
        </div>

        {customerNotFound && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-accent-red/5 border border-accent-red/15 p-4">
            <AlertCircle className="h-4 w-4 text-accent-red shrink-0" />
            <p className="text-sm text-accent-red">
              Customer not found. Please check the Customer ID and try again.
            </p>
          </div>
        )}

        {/* Customer Details Auto-filled */}
        {customer && (
          <div className="mt-6 animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="h-4 w-4 text-accent-green" />
              <p className="text-sm font-medium text-accent-green">Customer Found</p>
            </div>
            <div className="rounded-xl bg-white/[0.02] border border-accent-green/10 p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs text-dark-400">
                    <User className="h-3 w-3" /> Full Name
                  </label>
                  <p className="rounded-lg bg-white/[0.03] px-4 py-3 text-sm text-white border border-white/[0.06]">
                    {customer.name}
                  </p>
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs text-dark-400">
                    <Phone className="h-3 w-3" /> Mobile Number
                  </label>
                  <p className="rounded-lg bg-white/[0.03] px-4 py-3 text-sm text-white border border-white/[0.06]">
                    {customer.mobileNumber}
                  </p>
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs text-dark-400">
                    <Mail className="h-3 w-3" /> Email
                  </label>
                  <p className="rounded-lg bg-white/[0.03] px-4 py-3 text-sm text-white border border-white/[0.06]">
                    {customer.email}
                  </p>
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs text-dark-400">
                    <CreditCard className="h-3 w-3" /> Aadhaar Card
                  </label>
                  <p className="rounded-lg bg-white/[0.03] px-4 py-3 text-sm text-white border border-white/[0.06] font-mono">
                    {customer.aadhaarCard.replace(/(\d{4})/g, "$1 ").trim()}
                  </p>
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs text-dark-400">
                    <Calendar className="h-3 w-3" /> Date of Birth
                  </label>
                  <p className="rounded-lg bg-white/[0.03] px-4 py-3 text-sm text-white border border-white/[0.06]">
                    {new Date(customer.dateOfBirth).toLocaleDateString("en-IN", {
                      day: "2-digit", month: "long", year: "numeric"
                    })}
                  </p>
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs text-dark-400">
                    <Users className="h-3 w-3" /> Gender
                  </label>
                  <p className="rounded-lg bg-white/[0.03] px-4 py-3 text-sm text-white border border-white/[0.06]">
                    {customer.gender}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Step 2: Account Details */}
      {customer && (
        <div className="glass-card rounded-2xl p-8 animate-slide-up">
          <div className="flex items-center gap-2 mb-5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-secondary/15 text-xs font-bold text-accent-secondary">2</div>
            <h3 className="text-base font-semibold text-white">Account Details</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Account Type */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
                <Wallet className="h-3.5 w-3.5 text-dark-300" />
                Account Type
              </label>
              <div className="relative">
                <select
                  value={accountType}
                  onChange={(e) => setAccountType(e.target.value)}
                  className="w-full appearance-none rounded-xl bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none border border-white/[0.08] focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/30 transition-all"
                >
                  <option value="Savings">Savings Account</option>
                  <option value="Current">Current Account</option>
                  <option value="Fixed Deposit">Fixed Deposit</option>
                  <option value="Recurring Deposit">Recurring Deposit</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-400 pointer-events-none" />
              </div>
            </div>

            {/* Initial Amount */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
                <IndianRupee className="h-3.5 w-3.5 text-dark-300" />
                Initial Deposit Amount <span className="text-accent-red">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-dark-300">₹</span>
                <input
                  type="number"
                  value={initialAmount}
                  onChange={(e) => setInitialAmount(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className={`w-full rounded-xl bg-white/[0.04] pl-10 pr-4 py-3.5 text-lg font-bold text-white placeholder-dark-400 outline-none border transition-all duration-200 ${
                    errors.initialAmount
                      ? "border-accent-red/50 focus:border-accent-red focus:ring-1 focus:ring-accent-red/30"
                      : "border-white/[0.08] focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/30"
                  }`}
                />
              </div>
              {errors.initialAmount && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-accent-red">
                  <AlertCircle className="h-3 w-3" /> {errors.initialAmount}
                </p>
              )}

              {/* Quick Amounts */}
              <div className="flex flex-wrap gap-2 mt-3">
                {quickAmounts.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setInitialAmount(val.toString())}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all border ${
                      initialAmount === val.toString()
                        ? "bg-accent-primary/15 text-accent-primary border-accent-primary/25"
                        : "bg-white/[0.03] text-dark-200 border-white/[0.06] hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    ₹{val.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            {initialAmount && parseFloat(initialAmount) >= 0 && (
              <div className="rounded-xl bg-accent-secondary/5 border border-accent-secondary/10 p-5">
                <p className="text-xs font-semibold text-accent-secondary uppercase tracking-wider mb-3">Account Summary</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-300">Customer</span>
                    <span className="text-white font-medium">{customer.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-300">Account Type</span>
                    <span className="text-white font-medium">{accountType}</span>
                  </div>
                  <div className="flex justify-between text-sm border-t border-white/5 pt-2">
                    <span className="text-dark-200 font-semibold">Opening Balance</span>
                    <span className="text-accent-green font-bold text-lg">
                      ₹{parseFloat(initialAmount || "0").toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-accent-secondary to-cyan-600 px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:opacity-90 hover:shadow-xl hover:shadow-accent-secondary/20 active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              Create Account
            </button>
          </form>
        </div>
      )}

      {/* Success Popup */}
      {showPopup && createdAccount && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setShowPopup(false)} />
          <div className="relative w-full max-w-md rounded-2xl bg-dark-700 border border-white/10 p-8 shadow-2xl animate-scale-in">
            <button
              onClick={() => setShowPopup(false)}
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

            <h3 className="text-xl font-bold text-white text-center mb-2">Account Created!</h3>
            <p className="text-sm text-dark-300 text-center mb-6">Bank account has been opened successfully</p>

            <div className="rounded-xl bg-dark-800 border border-accent-green/20 p-5 mb-6">
              <p className="text-xs text-dark-400 uppercase tracking-wider mb-2 text-center">Account Number</p>
              <div className="flex items-center justify-center gap-3">
                <p className="text-2xl font-bold text-accent-green tracking-widest font-mono">
                  {createdAccount.accountNumber}
                </p>
                <button
                  onClick={handleCopy}
                  className="rounded-lg bg-white/5 p-2 text-dark-300 hover:text-white hover:bg-white/10 transition-all"
                >
                  {copied ? <Check className="h-4 w-4 text-accent-green" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Customer</span>
                <span className="text-white font-medium">{createdAccount.customerName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Customer ID</span>
                <span className="text-white font-medium font-mono">{createdAccount.customerId}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Account Type</span>
                <span className="text-white font-medium">{createdAccount.accountType}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Balance</span>
                <span className="text-accent-green font-bold">₹{createdAccount.balance.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              onClick={() => setShowPopup(false)}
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
