import { useState } from "react";
import axios from "axios";

import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  Clock,
  Wallet,
  Menu,
  X,
  UserCircle2,
  LogOut,
  ChevronDown,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Students", icon: Users, path: "/students" },
  { label: "Teacher", icon: GraduationCap, path: "/teachers" },
  { label: "Courses", icon: BookOpen, path: "/courses" },
  { label: "Attendance", icon: CalendarCheck, path: "/attendance" },
  { label: "Staff Attendance", icon: CalendarDays, path: "/staff-attendance" },
  { label: "Shift", icon: Clock, path: "/shift" },
  { label: "Expenses", icon: Wallet, path: "/expenses" },
];

export default function Layout() {
  const nav = useNavigate();

  const logout = async () => {
    try {
      await axios.post(
        "https://student-management-system-olfo.vercel.app/api/auth/logout",
        {},
        {
          withCredentials: true,
        },
      );

      localStorage.removeItem("token");
      nav("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const [open, setOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarMenuOpen, setSidebarMenuOpen] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: open ? 220 : 0,
          minWidth: open ? 220 : 0,
          background: "#1976D2",
          overflow: "hidden",
          transition: "width 0.25s ease, min-width 0.25s ease",
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          height: "100%",
        }}
      >
        {/* Brand */}
        <div
          style={{
            padding: "24px 20px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            borderBottom: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <UserCircle2 size={26} color="#fff" />
          <span
            style={{
              color: "#fff",
              fontSize: 17,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Reception
          </span>
        </div>

        {/* Links */}
        <nav style={{ flex: 1, paddingTop: 12 }}>
          {navItems.map(({ label, icon: Icon, path }) => (
            <NavLink
              key={path}
              to={path}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 20px",
                color: isActive ? "#fff" : "rgba(255,255,255,0.78)",
                background: isActive ? "rgba(255,255,255,0.15)" : "transparent",
                borderLeft: isActive
                  ? "3px solid #fff"
                  : "3px solid transparent",
                textDecoration: "none",
                fontSize: 14,
                fontWeight: isActive ? 600 : 400,
                whiteSpace: "nowrap",
              })}
            >
              <Icon size={19} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Logout */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.15)",
            padding: 12,
            position: "relative",
          }}
        >
          <button
            onClick={() => setSidebarMenuOpen((m) => !m)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              width: "100%",
              padding: "12px 8px",
              color: "rgba(255,255,255,0.85)",
              background: "transparent",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 14,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ display: "flex", gap: 12 }}>
              <LogOut size={19} />
              Logout
            </span>
            <ChevronDown size={16} />
          </button>

          {sidebarMenuOpen && (
            <div>
              <button onClick={logout}>
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Right side */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          marginLeft: open ? 220 : 0,
        }}
      >
        {/* Topbar */}
        <header
          style={{
            height: 60,
            background: "#fff",
            borderBottom: "1px solid #e0e0e0",
            display: "flex",
            justifyContent: "space-between",
            padding: "0 20px",
          }}
        >
          <button onClick={() => setOpen((o) => !o)}>
            {open ? <X /> : <Menu />}
          </button>

          <button onClick={logout}>
            <LogOut />
            Logout
          </button>
        </header>

        {/* Content */}
        <main style={{ flex: 1, padding: 24 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
