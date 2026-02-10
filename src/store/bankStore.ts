// ============================================================
// BANKING DATA STORE (In-memory for demo)
// Replace with actual Spring Boot API calls
// ============================================================

export interface Customer {
  customerId: string;
  name: string;
  mobileNumber: string;
  email: string;
  aadhaarCard: string;
  dateOfBirth: string;
  gender: "Male" | "Female" | "Other";
  createdAt: string;
}

export interface Account {
  accountNumber: string;
  customerId: string;
  customerName: string;
  accountType: string;
  balance: number;
  status: "Active" | "Inactive";
  createdAt: string;
}

export interface Transaction {
  id: string;
  accountNumber: string;
  type: "Deposit" | "Withdraw" | "Transfer";
  amount: number;
  balance: number;
  description: string;
  date: string;
  toAccountNumber?: string;
}

// Generate unique IDs
let customerCounter = 1000;
let accountCounter = 2000000000;
let transactionCounter = 0;

function generateCustomerId(): string {
  customerCounter++;
  return `CUS${customerCounter}`;
}

function generateAccountNumber(): string {
  accountCounter++;
  return `${accountCounter}`;
}

function generateTransactionId(): string {
  transactionCounter++;
  return `TXN${Date.now()}${transactionCounter}`;
}

// In-memory storage
const customers: Customer[] = [];
const accounts: Account[] = [];
const transactions: Transaction[] = [];

// ============ CUSTOMER OPERATIONS ============
export function createCustomer(data: {
  name: string;
  mobileNumber: string;
  email: string;
  aadhaarCard: string;
  dateOfBirth: string;
  gender: "Male" | "Female" | "Other";
}): Customer {
  const customer: Customer = {
    customerId: generateCustomerId(),
    ...data,
    createdAt: new Date().toISOString(),
  };
  customers.push(customer);
  return customer;
}

export function getCustomerById(customerId: string): Customer | undefined {
  return customers.find((c) => c.customerId === customerId);
}

export function getAllCustomers(): Customer[] {
  return [...customers];
}

// ============ ACCOUNT OPERATIONS ============
export function createAccount(data: {
  customerId: string;
  accountType: string;
  initialAmount: number;
}): Account | null {
  const customer = getCustomerById(data.customerId);
  if (!customer) return null;

  const account: Account = {
    accountNumber: generateAccountNumber(),
    customerId: data.customerId,
    customerName: customer.name,
    accountType: data.accountType,
    balance: data.initialAmount,
    status: "Active",
    createdAt: new Date().toISOString(),
  };
  accounts.push(account);

  // Record initial deposit
  if (data.initialAmount > 0) {
    const tx: Transaction = {
      id: generateTransactionId(),
      accountNumber: account.accountNumber,
      type: "Deposit",
      amount: data.initialAmount,
      balance: data.initialAmount,
      description: "Initial Deposit",
      date: new Date().toISOString(),
    };
    transactions.push(tx);
  }

  return account;
}

export function getAccountByNumber(accountNumber: string): Account | undefined {
  return accounts.find((a) => a.accountNumber === accountNumber);
}

export function getAccountsByCustomerId(customerId: string): Account[] {
  return accounts.filter((a) => a.customerId === customerId);
}

export function getAllAccounts(): Account[] {
  return [...accounts];
}

// ============ TRANSACTION OPERATIONS ============
export function deposit(accountNumber: string, amount: number, description: string): Transaction | null {
  const account = accounts.find((a) => a.accountNumber === accountNumber);
  if (!account || amount <= 0) return null;

  account.balance += amount;

  const tx: Transaction = {
    id: generateTransactionId(),
    accountNumber,
    type: "Deposit",
    amount,
    balance: account.balance,
    description: description || "Cash Deposit",
    date: new Date().toISOString(),
  };
  transactions.push(tx);
  return tx;
}

export function withdraw(accountNumber: string, amount: number, description: string): Transaction | string {
  const account = accounts.find((a) => a.accountNumber === accountNumber);
  if (!account) return "Account not found";
  if (amount <= 0) return "Invalid amount";
  if (account.balance < amount) return "Insufficient balance";

  account.balance -= amount;

  const tx: Transaction = {
    id: generateTransactionId(),
    accountNumber,
    type: "Withdraw",
    amount,
    balance: account.balance,
    description: description || "Cash Withdrawal",
    date: new Date().toISOString(),
  };
  transactions.push(tx);
  return tx;
}

export function transfer(
  fromAccountNumber: string,
  toAccountNumber: string,
  amount: number,
  description: string
): Transaction | string {
  const fromAccount = accounts.find((a) => a.accountNumber === fromAccountNumber);
  const toAccount = accounts.find((a) => a.accountNumber === toAccountNumber);

  if (!fromAccount) return "Source account not found";
  if (!toAccount) return "Destination account not found";
  if (fromAccountNumber === toAccountNumber) return "Cannot transfer to same account";
  if (amount <= 0) return "Invalid amount";
  if (fromAccount.balance < amount) return "Insufficient balance";

  fromAccount.balance -= amount;
  toAccount.balance += amount;

  const txFrom: Transaction = {
    id: generateTransactionId(),
    accountNumber: fromAccountNumber,
    type: "Transfer",
    amount: -amount,
    balance: fromAccount.balance,
    description: description || `Transfer to ${toAccountNumber}`,
    date: new Date().toISOString(),
    toAccountNumber,
  };

  const txTo: Transaction = {
    id: generateTransactionId(),
    accountNumber: toAccountNumber,
    type: "Transfer",
    amount: amount,
    balance: toAccount.balance,
    description: `Transfer from ${fromAccountNumber}`,
    date: new Date().toISOString(),
  };

  transactions.push(txFrom);
  transactions.push(txTo);
  return txFrom;
}

export function getTransactionsByAccount(accountNumber: string): Transaction[] {
  return transactions.filter((t) => t.accountNumber === accountNumber).reverse();
}

export function getAllTransactions(): Transaction[] {
  return [...transactions].reverse();
}

// ============ DASHBOARD STATS ============
export function getDashboardStats() {
  const totalCustomers = customers.length;
  const totalAccounts = accounts.length;
  const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0);
  const totalTransactions = transactions.length;
  const totalDeposits = transactions
    .filter((t) => t.type === "Deposit")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalWithdrawals = transactions
    .filter((t) => t.type === "Withdraw")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalTransfers = transactions
    .filter((t) => t.type === "Transfer" && t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return {
    totalCustomers,
    totalAccounts,
    totalBalance,
    totalTransactions,
    totalDeposits,
    totalWithdrawals,
    totalTransfers,
    recentTransactions: transactions.slice(-10).reverse(),
    recentCustomers: customers.slice(-5).reverse(),
    recentAccounts: accounts.slice(-5).reverse(),
  };
}
