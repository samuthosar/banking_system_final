import { useState } from "react";
import {
  Search,
  Download,
  FileText,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeftRight,
  Wallet,
  AlertCircle,
  Loader2,
  Printer,
  Calendar,
  IndianRupee,
} from "lucide-react";
import {
  getAccountByNumber,
  getTransactionsByAccount,
  type Account,
  type Transaction,
} from "../store/bankStore";

export function Statement() {
  const [accountNumber, setAccountNumber] = useState("");
  const [account, setAccount] = useState<Account | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [notFound, setNotFound] = useState(false);
  const [searching, setSearching] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const handleSearch = () => {
    if (!accountNumber.trim()) return;
    setSearching(true);
    setNotFound(false);
    setAccount(null);
    setTransactions([]);

    setTimeout(() => {
      const acc = getAccountByNumber(accountNumber.trim());
      if (acc) {
        setAccount(acc);
        const txns = getTransactionsByAccount(accountNumber.trim());
        setTransactions(txns);
        setNotFound(false);
      } else {
        setNotFound(true);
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

  // Filter by date
  const filteredTransactions = transactions.filter((tx) => {
    if (!fromDate && !toDate) return true;
    const txDate = new Date(tx.date).toISOString().split("T")[0];
    if (fromDate && txDate < fromDate) return false;
    if (toDate && txDate > toDate) return false;
    return true;
  });

  const totalDeposits = filteredTransactions
    .filter((t) => t.type === "Deposit" || (t.type === "Transfer" && t.amount > 0))
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const totalWithdrawals = filteredTransactions
    .filter((t) => t.type === "Withdraw" || (t.type === "Transfer" && t.amount < 0))
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const handleDownload = () => {
    if (!account || filteredTransactions.length === 0) return;

    let csv = "Transaction ID,Date,Type,Description,Amount,Balance\n";
    filteredTransactions.forEach((tx) => {
      csv += `${tx.id},${new Date(tx.date).toLocaleString()},${tx.type},"${tx.description}",${tx.amount},${tx.balance}\n`;
    });

    csv = `Account Number: ${account.accountNumber}\nCustomer: ${account.customerName}\nAccount Type: ${account.accountType}\nCurrent Balance: ${account.balance}\n\n${csv}`;
    csv += `\nTotal Credits: ${totalDeposits}\nTotal Debits: ${totalWithdrawals}\n`;

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `statement_${account.accountNumber}_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto animate-slide-up">
      {/* Header */}
      <div className="glass-card rounded-2xl p-8 mb-6 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-orange/5" />
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent-primary/5" />
        <div className="relative flex items-center gap-4">
          <div className="rounded-xl bg-gradient-to-br from-accent-orange to-orange-600 p-4 shadow-lg shadow-accent-orange/20">
            <FileText className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Account Statement</h2>
            <p className="text-sm text-dark-300">Search by account number to view and download transaction history</p>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="glass-card rounded-2xl p-8 mb-6 no-print">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={accountNumber}
              onChange={(e) => {
                setAccountNumber(e.target.value);
                setNotFound(false);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Enter Account Number"
              className="w-full rounded-xl bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder-dark-400 outline-none border border-white/[0.08] focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/30 transition-all font-mono tracking-wider"
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={searching || !accountNumber.trim()}
            className="rounded-xl bg-gradient-to-r from-accent-orange to-orange-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-40 shadow-lg shadow-accent-orange/15 flex items-center gap-2"
          >
            {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            Get Statement
          </button>
        </div>

        {notFound && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-accent-red/5 border border-accent-red/15 p-4">
            <AlertCircle className="h-4 w-4 text-accent-red shrink-0" />
            <p className="text-sm text-accent-red">Account not found. Please check the account number.</p>
          </div>
        )}
      </div>

      {/* Account Info & Transactions */}
      {account && (
        <div className="space-y-6 animate-slide-up">
          {/* Account Info Card */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 p-4">
                  <Wallet className="h-6 w-6 text-accent-primary" />
                </div>
                <div>
                  <p className="text-xs text-dark-400 uppercase tracking-wider">Account Holder</p>
                  <h3 className="text-lg font-bold text-white">{account.customerName}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-dark-300 font-mono">{account.accountNumber}</span>
                    <span className="text-[10px] bg-accent-primary/10 text-accent-primary px-2 py-0.5 rounded-full font-medium">
                      {account.accountType}
                    </span>
                    <span className="text-[10px] bg-accent-green/10 text-accent-green px-2 py-0.5 rounded-full font-medium">
                      {account.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-dark-400 uppercase tracking-wider">Current Balance</p>
                <p className="text-2xl font-bold text-accent-green">
                  ₹{account.balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white/5 p-2.5">
                  <Calendar className="h-4 w-4 text-dark-200" />
                </div>
                <div>
                  <p className="text-[10px] text-dark-400 uppercase tracking-wider">Transactions</p>
                  <p className="text-xl font-bold text-white">{filteredTransactions.length}</p>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-accent-green/10 p-2.5">
                  <ArrowDownLeft className="h-4 w-4 text-accent-green" />
                </div>
                <div>
                  <p className="text-[10px] text-dark-400 uppercase tracking-wider">Total Credits</p>
                  <p className="text-xl font-bold text-accent-green">₹{totalDeposits.toLocaleString("en-IN")}</p>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-accent-red/10 p-2.5">
                  <ArrowUpRight className="h-4 w-4 text-accent-red" />
                </div>
                <div>
                  <p className="text-[10px] text-dark-400 uppercase tracking-wider">Total Debits</p>
                  <p className="text-xl font-bold text-accent-red">₹{totalWithdrawals.toLocaleString("en-IN")}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters & Actions */}
          <div className="glass-card rounded-2xl p-6 no-print">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div>
                  <label className="text-[10px] text-dark-400 uppercase tracking-wider block mb-1">From Date</label>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="rounded-lg bg-white/[0.04] px-3 py-2 text-sm text-white outline-none border border-white/[0.08] focus:border-accent-primary/50 transition-all"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-dark-400 uppercase tracking-wider block mb-1">To Date</label>
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="rounded-lg bg-white/[0.04] px-3 py-2 text-sm text-white outline-none border border-white/[0.08] focus:border-accent-primary/50 transition-all"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-dark-200 transition-all hover:bg-white/[0.08] border border-white/[0.06]"
                >
                  <Printer className="h-4 w-4" />
                  Print
                </button>
                <button
                  onClick={handleDownload}
                  disabled={filteredTransactions.length === 0}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-green to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-40 shadow-lg shadow-accent-green/15"
                >
                  <Download className="h-4 w-4" />
                  Download CSV
                </button>
              </div>
            </div>
          </div>

          {/* Transactions Table */}
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 border-b border-white/[0.04] px-6 py-3.5 bg-white/[0.02]">
              <div className="col-span-2 text-[10px] font-bold uppercase tracking-wider text-dark-400">Date</div>
              <div className="col-span-1 text-[10px] font-bold uppercase tracking-wider text-dark-400">Type</div>
              <div className="col-span-4 text-[10px] font-bold uppercase tracking-wider text-dark-400">Description</div>
              <div className="col-span-2 text-[10px] font-bold uppercase tracking-wider text-dark-400 text-right">Amount</div>
              <div className="col-span-3 text-[10px] font-bold uppercase tracking-wider text-dark-400 text-right">Balance</div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-white/[0.03]">
              {filteredTransactions.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <IndianRupee className="h-12 w-12 text-dark-400 mb-3" />
                  <p className="text-sm text-dark-300">No transactions found</p>
                  <p className="text-xs text-dark-400 mt-1">
                    {transactions.length > 0 ? "Try adjusting the date filters" : "No transactions on this account yet"}
                  </p>
                </div>
              ) : (
                filteredTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-6 py-4 transition-all hover:bg-white/[0.02]"
                  >
                    {/* Date */}
                    <div className="col-span-2 flex items-center">
                      <span className="text-sm text-dark-200">
                        {new Date(tx.date).toLocaleDateString("en-IN", {
                          day: "2-digit", month: "short", year: "numeric"
                        })}
                      </span>
                    </div>

                    {/* Type */}
                    <div className="col-span-1 flex items-center">
                      <div className={`rounded-lg p-1.5 ${
                        tx.type === "Deposit" || (tx.type === "Transfer" && tx.amount > 0)
                          ? "bg-accent-green/10" 
                          : tx.type === "Withdraw"
                          ? "bg-accent-red/10"
                          : "bg-accent-blue/10"
                      }`}>
                        {tx.type === "Deposit" || (tx.type === "Transfer" && tx.amount > 0) ? (
                          <ArrowDownLeft className="h-3.5 w-3.5 text-accent-green" />
                        ) : tx.type === "Withdraw" ? (
                          <ArrowUpRight className="h-3.5 w-3.5 text-accent-red" />
                        ) : (
                          <ArrowLeftRight className="h-3.5 w-3.5 text-accent-blue" />
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <div className="col-span-4 flex items-center">
                      <div>
                        <p className="text-sm font-medium text-white">{tx.description}</p>
                        <p className="text-[10px] text-dark-400 md:hidden">
                          {new Date(tx.date).toLocaleDateString()} • {tx.type}
                        </p>
                      </div>
                    </div>

                    {/* Amount */}
                    <div className="col-span-2 flex items-center justify-end">
                      <span className={`text-sm font-bold ${
                        tx.type === "Deposit" || (tx.type === "Transfer" && tx.amount > 0)
                          ? "text-accent-green" : "text-accent-red"
                      }`}>
                        {tx.amount > 0 ? "+" : ""}₹{Math.abs(tx.amount).toLocaleString("en-IN")}
                      </span>
                    </div>

                    {/* Balance */}
                    <div className="col-span-3 flex items-center justify-end">
                      <span className="text-sm font-semibold text-white">
                        ₹{tx.balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Empty State when nothing searched */}
      {!account && !notFound && !searching && (
        <div className="glass-card rounded-2xl p-16 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-orange/10 to-accent-orange/5 mb-5">
            <FileText className="h-10 w-10 text-accent-orange/60" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">View Account Statement</h3>
          <p className="text-sm text-dark-300 max-w-md mx-auto">
            Enter an account number above to view the complete transaction history. 
            You can filter by date and download the statement as a CSV file.
          </p>
        </div>
      )}
    </div>
  );
}
