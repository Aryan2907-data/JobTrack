
import { useEffect, useMemo, useState } from "react";
import API from "./api/axios";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  Plus,
  Search,
  Bell,
  Settings,
  Menu,
  X,
  CheckCircle2,
  XCircle,
  CalendarDays,
  MapPin,
  Pencil,
  Trash2,
  Filter,
  LogOut,
  LockKeyhole,
  Mail,
  User,
} from "lucide-react";

const emptyForm = {
  company: "",
  role: "",
  location: "",
  date: "",
  status: "Applied",
};

const statusStyles = {
  Applied: "bg-blue-50 text-blue-700",
  Interview: "bg-amber-50 text-amber-700",
  Selected: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-700",
};

function App() {
  // Authentication states
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState("login");

  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [authLoading, setAuthLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState("");

  // Dashboard states
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Fetch logged-in user's jobs
  async function fetchJobs() {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/jobs");

      setJobs(response.data.data || []);
    } catch (err) {
      console.error("Fetch Jobs Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load applications."
      );
    } finally {
      setLoading(false);
    }
  }

  // Fetch jobs whenever authentication changes
  useEffect(() => {
    if (token) {
      fetchJobs();
    } else {
      setJobs([]);
      setLoading(false);
    }
  }, [token]);

  // Signup / Login handler
  async function handleAuthSubmit(e) {
    e.preventDefault();

    try {
      setAuthLoading(true);
      setAuthMessage("");

      if (authMode === "signup") {
        await API.post("/auth/signup", {
          name: authForm.name.trim(),
          email: authForm.email.trim().toLowerCase(),
          password: authForm.password,
        });
      }

      // Login after signup, or directly login
      const loginResponse = await API.post("/auth/login", {
        email: authForm.email.trim().toLowerCase(),
        password: authForm.password,
      });

      const { token: newToken, user: loggedInUser } =
        loginResponse.data;

      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(loggedInUser));

      setUser(loggedInUser);
      setToken(newToken);

      setAuthForm({
        name: "",
        email: "",
        password: "",
      });

      setAuthMessage("");
    } catch (err) {
      console.error("Authentication Error:", err);

      setAuthMessage(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setAuthLoading(false);
    }
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
    setJobs([]);

    setSearch("");
    setFilter("All");
    setError("");
    setAuthMode("login");
    setAuthMessage("");
  }

  // Dashboard statistics
  const stats = [
    {
      label: "Total Applications",
      value: jobs.length,
      icon: BriefcaseBusiness,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Interviews",
      value: jobs.filter(j => j.status === "Interview").length,
      icon: CalendarDays,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Selected",
      value: jobs.filter(j => j.status === "Selected").length,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Rejected",
      value: jobs.filter(j => j.status === "Rejected").length,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
    },
  ];

  // Search and filter
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch =
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.role.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || job.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [jobs, search, filter]);

  // Add or update application
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        await API.put(`/jobs/${editingId}`, form);
      } else {
        await API.post("/jobs", form);
      }

      await fetchJobs();

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
    } catch (err) {
      console.error("Save Job Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to save application. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  // Open edit form
  function handleEdit(job) {
    setForm({
      company: job.company,
      role: job.role,
      location: job.location,
      date: job.date,
      status: job.status,
    });

    setEditingId(job._id);
    setShowForm(true);
  }

  // Delete application
  async function handleDelete(id) {
    if (window.confirm("Delete this application?")) {
      try {
        setError("");

        await API.delete(`/jobs/${id}`);

        setJobs(prevJobs =>
          prevJobs.filter(job => job._id !== id)
        );
      } catch (err) {
        console.error("Delete Job Error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to delete application."
        );
      }
    }
  }

  // Close form
  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  // =========================================
  // LOGIN / SIGNUP SCREEN
  // =========================================

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">

        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-lg sm:p-9">

          <div className="mb-8 text-center">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white">
              <BriefcaseBusiness size={28} />
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              JobTrack
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Organize your job search journey.
            </p>

          </div>

          <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">

            <button
              type="button"
              onClick={() => {
                setAuthMode("login");
                setAuthMessage("");
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold ${
                authMode === "login"
                  ? "bg-white text-indigo-700 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMode("signup");
                setAuthMessage("");
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold ${
                authMode === "signup"
                  ? "bg-white text-indigo-700 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Sign Up
            </button>

          </div>

          <h2 className="mb-1 text-xl font-bold text-slate-900">
            {authMode === "login"
              ? "Welcome back!"
              : "Create your account"}
          </h2>

          <p className="mb-6 text-sm text-slate-500">
            {authMode === "login"
              ? "Login to manage your applications."
              : "Get started with your job search."}
          </p>

          {authMessage && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {authMessage}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">

            {authMode === "signup" && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Full Name
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4">
                  <User size={18} className="text-slate-400" />

                  <input
                    type="text"
                    required
                    value={authForm.name}
                    onChange={e =>
                      setAuthForm({
                        ...authForm,
                        name: e.target.value,
                      })
                    }
                    placeholder="Enter your name"
                    className="w-full py-3 text-sm outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4">
                <Mail size={18} className="text-slate-400" />

                <input
                  type="email"
                  required
                  value={authForm.email}
                  onChange={e =>
                    setAuthForm({
                      ...authForm,
                      email: e.target.value,
                    })
                  }
                  placeholder="you@example.com"
                  className="w-full py-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4">
                <LockKeyhole size={18} className="text-slate-400" />

                <input
                  type="password"
                  required
                  minLength={8}
                  value={authForm.password}
                  onChange={e =>
                    setAuthForm({
                      ...authForm,
                      password: e.target.value,
                    })
                  }
                  placeholder="Minimum 8 characters"
                  className="w-full py-3 text-sm outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-indigo-600 py-3.5 font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
            >
              {authLoading
                ? "Please wait..."
                : authMode === "login"
                  ? "Login to JobTrack"
                  : "Create Account"}
            </button>

          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            JobTrack – Your job search, organized.
          </p>

        </div>
      </div>
    );
  }

  // =========================================
  // AUTHENTICATED DASHBOARD
  // =========================================

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white p-6 transition-transform lg:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        <div className="mb-10 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-indigo-600 p-2 text-white">
              <BriefcaseBusiness size={22} />
            </div>

            <span className="text-xl font-bold text-slate-900">
              JobTrack
            </span>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setMobileMenu(false)}
          >
            <X />
          </button>

        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <button className="flex items-center gap-3 rounded-xl bg-indigo-50 px-4 py-3 text-left font-semibold text-indigo-700">
          <LayoutDashboard size={19} />
          Dashboard
        </button>

        <button className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-500 hover:bg-slate-50">
          <BriefcaseBusiness size={19} />
          Applications
        </button>

        <div className="mt-auto border-t border-slate-100 pt-5">

          <button className="flex items-center gap-3 px-3 py-2 text-slate-500">
            <Settings size={19} />
            Settings
          </button>

          <button
            onClick={handleLogout}
            className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-red-600 hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>

          <p className="mt-5 text-xs text-slate-400">
            JobTrack v1.0
          </p>

        </div>

      </aside>

      {/* Main Content */}
      <main className="min-h-screen lg:ml-64">

        {/* Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-8">

          <div className="flex items-center gap-3">

            <button
              className="lg:hidden"
              onClick={() => setMobileMenu(true)}
            >
              <Menu />
            </button>

            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Dashboard
              </h1>

              <p className="hidden text-sm text-slate-500 sm:block">
                Manage your job search in one place.
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <button className="rounded-full border border-slate-200 p-2 text-slate-500">
              <Bell size={19} />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <span className="hidden text-sm font-semibold text-slate-700 sm:block">
              {user?.name || "User"}
            </span>

            <button
              onClick={handleLogout}
              title="Logout"
              className="rounded-xl p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut size={19} />
            </button>

          </div>

        </header>

        <div className="p-5 sm:p-8">

          {/* Welcome Section */}
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Welcome back, {user?.name || "User"}!
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Here's an overview of your job applications.
              </p>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              <Plus size={19} />
              Add Application
            </button>

          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}

              <button
                onClick={() => setError("")}
                className="ml-3 font-semibold underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Statistics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map(stat => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-center justify-between">

                    <p className="text-sm text-slate-500">
                      {stat.label}
                    </p>

                    <div className={`rounded-xl p-2.5 ${stat.color}`}>
                      <Icon size={20} />
                    </div>

                  </div>

                  <p className="mt-4 text-3xl font-bold text-slate-900">
                    {loading ? "..." : stat.value}
                  </p>

                </div>
              );
            })}

          </div>

          {/* Applications Table */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white">

            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h3 className="font-bold text-slate-900">
                  Recent Applications
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Track and manage your applications.
                </p>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col gap-2 sm:flex-row">

                <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
                  <Search size={17} className="text-slate-400" />

                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search company or role"
                    className="w-full py-2 text-sm outline-none sm:w-48"
                  />
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
                  <Filter size={16} className="text-slate-400" />

                  <select
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                    className="bg-transparent py-2 text-sm outline-none"
                  >
                    {["All", "Applied", "Interview", "Selected", "Rejected"].map(s => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>

              </div>

            </div>

            {/* Table */}
            <div className="overflow-x-auto">

              <table className="w-full min-w-[720px] text-left">

                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Company / Role</th>
                    <th className="px-5 py-4">Location</th>
                    <th className="px-5 py-4">Applied Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {loading ? (
                    <tr>
                      <td colSpan="5" className="px-5 py-12 text-center text-sm text-slate-500">
                        Loading applications...
                      </td>
                    </tr>
                  ) : (
                    <>
                      {filteredJobs.map(job => (
                        <tr key={job._id} className="hover:bg-slate-50">

                          <td className="px-5 py-4">
                            <p className="font-semibold text-slate-800">
                              {job.company}
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                              {job.role}
                            </p>
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            <span className="flex items-center gap-1">
                              <MapPin size={15} />
                              {job.location}
                            </span>
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {job.date || "—"}
                          </td>

                          <td className="px-5 py-4">
                            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[job.status] || ""}`}>
                              {job.status}
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">

                              <button
                                onClick={() => handleEdit(job)}
                                className="text-slate-400 hover:text-indigo-600"
                                title="Edit"
                              >
                                <Pencil size={17} />
                              </button>

                              <button
                                onClick={() => handleDelete(job._id)}
                                className="text-slate-400 hover:text-red-600"
                                title="Delete"
                              >
                                <Trash2 size={17} />
                              </button>

                            </div>
                          </td>

                        </tr>
                      ))}

                      {filteredJobs.length === 0 && (
                        <tr>
                          <td colSpan="5" className="px-5 py-12 text-center text-sm text-slate-500">
                            No applications found.
                          </td>
                        </tr>
                      )}
                    </>
                  )}

                </tbody>

              </table>

            </div>

          </div>

          <p className="mt-5 text-center text-xs text-slate-400">
            JobTrack – Your job search, organized.
          </p>

        </div>

      </main>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4">

          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">

              <h3 className="text-xl font-bold text-slate-900">
                {editingId ? "Edit Application" : "Add New Application"}
              </h3>

              <button
                onClick={closeForm}
                className="text-slate-400 hover:text-slate-700"
              >
                <X />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {[
                {
                  label: "Company Name",
                  key: "company",
                  placeholder: "e.g. Google",
                },
                {
                  label: "Job Role",
                  key: "role",
                  placeholder: "e.g. React Developer",
                },
                {
                  label: "Location",
                  key: "location",
                  placeholder: "e.g. Bangalore",
                },
              ].map(field => (
                <div key={field.key}>

                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    {field.label}
                  </label>

                  <input
                    required
                    value={form[field.key]}
                    onChange={e =>
                      setForm({
                        ...form,
                        [field.key]: e.target.value,
                      })
                    }
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />

                </div>
              ))}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Applied Date
                </label>

                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={e =>
                    setForm({
                      ...form,
                      date: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Application Status
                </label>

                <select
                  value={form.status}
                  onChange={e =>
                    setForm({
                      ...form,
                      status: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                >
                  {["Applied", "Interview", "Selected", "Rejected"].map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "Add Application"}
              </button>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default App;
