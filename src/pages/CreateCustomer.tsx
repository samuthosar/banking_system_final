import { useState } from "react";
import {
  User,
  Phone,
  Mail,
  CreditCard,
  Calendar,
  Users,
  CheckCircle2,
  X,
  Sparkles,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";
import { createCustomer, type Customer } from "../store/bankStore";

export function CreateCustomer() {
  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    email: "",
    aadhaarCard: "",
    dateOfBirth: "",
    gender: "" as "Male" | "Female" | "Other" | "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPopup, setShowPopup] = useState(false);
  const [createdCustomer, setCreatedCustomer] = useState<Customer | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.mobileNumber.trim()) newErrors.mobileNumber = "Mobile number is required";
    else if (!/^\d{10}$/.test(formData.mobileNumber)) newErrors.mobileNumber = "Enter valid 10-digit number";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter valid email";
    if (!formData.aadhaarCard.trim()) newErrors.aadhaarCard = "Aadhaar number is required";
    else if (!/^\d{12}$/.test(formData.aadhaarCard)) newErrors.aadhaarCard = "Enter valid 12-digit Aadhaar";
    if (!formData.dateOfBirth) newErrors.dateOfBirth = "Date of birth is required";
    if (!formData.gender) newErrors.gender = "Gender is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const customer = createCustomer({
      name: formData.name,
      mobileNumber: formData.mobileNumber,
      email: formData.email,
      aadhaarCard: formData.aadhaarCard,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender as "Male" | "Female" | "Other",
    });

    setCreatedCustomer(customer);
    setShowPopup(true);
    setFormData({ name: "", mobileNumber: "", email: "", aadhaarCard: "", dateOfBirth: "", gender: "" });
    setErrors({});
  };

  const handleCopy = () => {
    if (createdCustomer) {
      navigator.clipboard.writeText(createdCustomer.customerId).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const inputClass = (field: string) =>
    `w-full rounded-xl bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder-dark-400 outline-none border transition-all duration-200 ${
      errors[field]
        ? "border-accent-red/50 focus:border-accent-red focus:ring-1 focus:ring-accent-red/30"
        : "border-white/[0.08] focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/30"
    }`;

  return (
    <div className="max-w-3xl mx-auto animate-slide-up">
      {/* Header Card */}
      <div className="glass-card rounded-2xl p-8 mb-6 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-primary/5" />
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent-secondary/5" />
        <div className="relative flex items-center gap-4">
          <div className="rounded-xl bg-gradient-to-br from-accent-primary to-purple-600 p-4 shadow-lg shadow-accent-primary/20">
            <Users className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Create New Customer</h2>
            <p className="text-sm text-dark-300">Fill in the customer details to register them in the system</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="glass-card rounded-2xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
              <User className="h-3.5 w-3.5 text-dark-300" />
              Full Name <span className="text-accent-red">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter customer full name"
              className={inputClass("name")}
            />
            {errors.name && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-accent-red">
                <AlertCircle className="h-3 w-3" /> {errors.name}
              </p>
            )}
          </div>

          {/* Mobile & Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
                <Phone className="h-3.5 w-3.5 text-dark-300" />
                Mobile Number <span className="text-accent-red">*</span>
              </label>
              <input
                type="text"
                value={formData.mobileNumber}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                  setFormData({ ...formData, mobileNumber: val });
                }}
                placeholder="10-digit mobile number"
                className={inputClass("mobileNumber")}
              />
              {errors.mobileNumber && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-accent-red">
                  <AlertCircle className="h-3 w-3" /> {errors.mobileNumber}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
                <Mail className="h-3.5 w-3.5 text-dark-300" />
                Email Address <span className="text-accent-red">*</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="customer@email.com"
                className={inputClass("email")}
              />
              {errors.email && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-accent-red">
                  <AlertCircle className="h-3 w-3" /> {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Aadhaar Card */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
              <CreditCard className="h-3.5 w-3.5 text-dark-300" />
              Aadhaar Card Number <span className="text-accent-red">*</span>
            </label>
            <input
              type="text"
              value={formData.aadhaarCard}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "").slice(0, 12);
                setFormData({ ...formData, aadhaarCard: val });
              }}
              placeholder="12-digit Aadhaar number"
              className={inputClass("aadhaarCard")}
            />
            {errors.aadhaarCard && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-accent-red">
                <AlertCircle className="h-3 w-3" /> {errors.aadhaarCard}
              </p>
            )}
          </div>

          {/* DOB & Gender Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
                <Calendar className="h-3.5 w-3.5 text-dark-300" />
                Date of Birth <span className="text-accent-red">*</span>
              </label>
              <input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                className={inputClass("dateOfBirth")}
              />
              {errors.dateOfBirth && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-accent-red">
                  <AlertCircle className="h-3 w-3" /> {errors.dateOfBirth}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-dark-200">
                <Users className="h-3.5 w-3.5 text-dark-300" />
                Gender <span className="text-accent-red">*</span>
              </label>
              <div className="flex gap-3">
                {(["Male", "Female", "Other"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setFormData({ ...formData, gender: g })}
                    className={`flex-1 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 border ${
                      formData.gender === g
                        ? "bg-accent-primary/15 text-accent-primary border-accent-primary/30 shadow-lg shadow-accent-primary/10"
                        : "bg-white/[0.04] text-dark-200 border-white/[0.08] hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
              {errors.gender && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-accent-red">
                  <AlertCircle className="h-3 w-3" /> {errors.gender}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-accent-primary via-purple-500 to-accent-primary px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:opacity-90 hover:shadow-xl hover:shadow-accent-primary/20 active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4" />
            Create Customer
          </button>
        </form>
      </div>

      {/* Success Popup Modal */}
      {showPopup && createdCustomer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setShowPopup(false)} />
          <div className="relative w-full max-w-md rounded-2xl bg-dark-700 border border-white/10 p-8 shadow-2xl animate-scale-in">
            {/* Close Button */}
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 rounded-lg p-1.5 text-dark-300 hover:text-white hover:bg-white/5 transition-all"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Success Icon */}
            <div className="flex justify-center mb-6">
              <div className="rounded-full bg-accent-green/10 p-4 animate-pulse-glow">
                <div className="rounded-full bg-accent-green/20 p-3">
                  <CheckCircle2 className="h-10 w-10 text-accent-green" />
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-white text-center mb-2">
              Customer Created Successfully!
            </h3>
            <p className="text-sm text-dark-300 text-center mb-6">
              The customer has been registered in the system
            </p>

            {/* Customer ID Display */}
            <div className="rounded-xl bg-dark-800 border border-accent-green/20 p-5 mb-6">
              <p className="text-xs text-dark-400 uppercase tracking-wider mb-2 text-center">Customer ID</p>
              <div className="flex items-center justify-center gap-3">
                <p className="text-2xl font-bold text-accent-green tracking-widest font-mono">
                  {createdCustomer.customerId}
                </p>
                <button
                  onClick={handleCopy}
                  className="rounded-lg bg-white/5 p-2 text-dark-300 hover:text-white hover:bg-white/10 transition-all"
                  title="Copy ID"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-accent-green" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Customer Details */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Name</span>
                <span className="text-white font-medium">{createdCustomer.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Mobile</span>
                <span className="text-white font-medium">{createdCustomer.mobileNumber}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Email</span>
                <span className="text-white font-medium">{createdCustomer.email}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-400">Gender</span>
                <span className="text-white font-medium">{createdCustomer.gender}</span>
              </div>
            </div>

            <p className="text-xs text-accent-orange text-center bg-accent-orange/5 border border-accent-orange/10 rounded-lg p-3">
              ⚠️ Please save this Customer ID. You will need it to create a bank account.
            </p>

            <button
              onClick={() => setShowPopup(false)}
              className="w-full mt-5 rounded-xl bg-accent-green/10 border border-accent-green/20 px-6 py-3 text-sm font-semibold text-accent-green transition-all hover:bg-accent-green/20"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
