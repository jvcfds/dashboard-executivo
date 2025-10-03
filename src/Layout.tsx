import React, { ReactNode, useEffect, useState } from "react";
import {
  LayoutDashboard,
  BarChart3,
  Settings,
  Menu,
  Download,
  Sun,
  Moon,
} from "lucide-react";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  // Detecta tema salvo ou padrão do sistema
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved ? saved === "dark" : prefersDark;

    setDarkMode(initial);
    document.documentElement.classList.toggle("dark", initial);
  }, []);

  // Atualiza tema
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-200">
      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 md:hidden z-40"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-64 bg-gray-200 dark:bg-gray-800 p-6 z-50 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-6 flex items-center gap-2">
          <LayoutDashboard className="w-6 h-6" />
          Dashboard
        </h2>

        <nav className="space-y-3">
          <a href="#" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-500">
            <BarChart3 className="w-5 h-5" /> Visão Geral
          </a>
          <a href="#" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-500">
            <LayoutDashboard className="w-5 h-5" /> Relatórios
          </a>
          <a href="#" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-500">
            <Settings className="w-5 h-5" /> Configurações
          </a>
        </nav>
      </aside>

      {/* Conteúdo */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-gray-200 dark:bg-gray-800 px-4 md:px-6 py-3 flex items-center justify-between shadow">
          <button
            className="md:hidden px-3 py-2 bg-gray-300 dark:bg-gray-700 rounded"
            onClick={() => setOpen(!open)}
          >
            <Menu className="w-5 h-5" />
          </button>

          <h1 className="text-xl md:text-2xl font-bold text-blue-700 dark:text-blue-400">
            Dashboard Executivo
          </h1>

          <div className="flex items-center gap-2">
            <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-blue-600 rounded-lg text-white hover:bg-blue-700 text-sm">
              <Download className="w-4 h-4" />
              Exportar
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-yellow-400" />
              ) : (
                <Moon className="w-4 h-4 text-blue-400" />
              )}
            </button>
          </div>
        </header>

        {/* Main */}
        <main className="p-4 md:p-6 flex-1">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
