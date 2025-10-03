import { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar,
  PieChart, Pie, Cell, Legend,
} from "recharts";

type DataPoint = { label: string; value: number };

const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626"];

export default function Dashboard() {
  // Estados com persistência no localStorage
  const [lineData, setLineData] = useState<DataPoint[]>([]);
  const [barData, setBarData] = useState<DataPoint[]>([]);
  const [pieData, setPieData] = useState<DataPoint[]>([]);

  // Inputs
  const [lineLabel, setLineLabel] = useState("");
  const [lineValue, setLineValue] = useState<number>(0);

  const [barLabel, setBarLabel] = useState("");
  const [barValue, setBarValue] = useState<number>(0);

  const [pieLabel, setPieLabel] = useState("");
  const [pieValue, setPieValue] = useState<number>(0);

  // Carregar localStorage
  useEffect(() => {
    setLineData(
      JSON.parse(localStorage.getItem("lineData") || "[]") || [
        { label: "Jan", value: 400 },
        { label: "Fev", value: 650 },
        { label: "Mar", value: 820 },
      ]
    );
    setBarData(
      JSON.parse(localStorage.getItem("barData") || "[]") || [
        { label: "Produto A", value: 2400 },
        { label: "Produto B", value: 1398 },
      ]
    );
    setPieData(
      JSON.parse(localStorage.getItem("pieData") || "[]") || [
        { label: "Mobile", value: 400 },
        { label: "Web", value: 300 },
        { label: "Desktop", value: 300 },
      ]
    );
  }, []);

  // Salvar localStorage sempre que mudar
  useEffect(() => localStorage.setItem("lineData", JSON.stringify(lineData)), [lineData]);
  useEffect(() => localStorage.setItem("barData", JSON.stringify(barData)), [barData]);
  useEffect(() => localStorage.setItem("pieData", JSON.stringify(pieData)), [pieData]);

  // Funções genéricas
  const addData = (type: "line" | "bar" | "pie") => {
    if (type === "line" && lineLabel && lineValue > 0) {
      setLineData([...lineData, { label: lineLabel, value: lineValue }]);
      setLineLabel(""); setLineValue(0);
    }
    if (type === "bar" && barLabel && barValue > 0) {
      setBarData([...barData, { label: barLabel, value: barValue }]);
      setBarLabel(""); setBarValue(0);
    }
    if (type === "pie" && pieLabel && pieValue > 0) {
      setPieData([...pieData, { label: pieLabel, value: pieValue }]);
      setPieLabel(""); setPieValue(0);
    }
  };

  const removeData = (type: "line" | "bar" | "pie", label: string) => {
    if (type === "line") setLineData(lineData.filter((d) => d.label !== label));
    if (type === "bar") setBarData(barData.filter((d) => d.label !== label));
    if (type === "pie") setPieData(pieData.filter((d) => d.label !== label));
  };

  return (
    <div className="space-y-8">
      {/* ===== Usuários (Line Chart) ===== */}
      <div className="bg-gray-200 dark:bg-gray-800 p-5 rounded-lg shadow">
        <h2 className="font-semibold mb-4">Usuários (Gráfico de Linha)</h2>
        {/* Form */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            value={lineLabel}
            onChange={(e) => setLineLabel(e.target.value)}
            placeholder="Mês ou Label"
            className="px-3 py-2 flex-1 rounded bg-gray-100 dark:bg-gray-700"
          />
          <input
            type="number"
            value={lineValue || ""}
            onChange={(e) => setLineValue(Number(e.target.value))}
            placeholder="Quantidade"
            className="px-3 py-2 w-full sm:w-40 rounded bg-gray-100 dark:bg-gray-700"
          />
          <button
            onClick={() => addData("line")}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Adicionar
          </button>
        </div>
        {/* Chart */}
        <div className="h-80 w-full">
          <ResponsiveContainer>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="label" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        {/* Lista */}
        <ul className="mt-3 space-y-1 text-sm">
          {lineData.map((d) => (
            <li key={d.label} className="flex justify-between">
              {d.label}: {d.value}
              <button
                onClick={() => removeData("line", d.label)}
                className="px-2 py-1 bg-red-600 text-white rounded"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ===== Vendas (Bar Chart) ===== */}
      <div className="bg-gray-200 dark:bg-gray-800 p-5 rounded-lg shadow">
        <h2 className="font-semibold mb-4">Vendas (Gráfico de Barras)</h2>
        {/* Form */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            value={barLabel}
            onChange={(e) => setBarLabel(e.target.value)}
            placeholder="Produto"
            className="px-3 py-2 flex-1 rounded bg-gray-100 dark:bg-gray-700"
          />
          <input
            type="number"
            value={barValue || ""}
            onChange={(e) => setBarValue(Number(e.target.value))}
            placeholder="Vendas"
            className="px-3 py-2 w-full sm:w-40 rounded bg-gray-100 dark:bg-gray-700"
          />
          <button
            onClick={() => addData("bar")}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Adicionar
          </button>
        </div>
        {/* Chart */}
        <div className="h-80 w-full">
          <ResponsiveContainer>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="label" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Bar dataKey="value" fill="#16a34a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Lista */}
        <ul className="mt-3 space-y-1 text-sm">
          {barData.map((d) => (
            <li key={d.label} className="flex justify-between">
              {d.label}: {d.value}
              <button
                onClick={() => removeData("bar", d.label)}
                className="px-2 py-1 bg-red-600 text-white rounded"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ===== Plataformas (Pie Chart) ===== */}
      <div className="bg-gray-200 dark:bg-gray-800 p-5 rounded-lg shadow">
        <h2 className="font-semibold mb-4">Plataformas (Gráfico de Pizza)</h2>
        {/* Form */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            value={pieLabel}
            onChange={(e) => setPieLabel(e.target.value)}
            placeholder="Plataforma"
            className="px-3 py-2 flex-1 rounded bg-gray-100 dark:bg-gray-700"
          />
          <input
            type="number"
            value={pieValue || ""}
            onChange={(e) => setPieValue(Number(e.target.value))}
            placeholder="Valor"
            className="px-3 py-2 w-full sm:w-40 rounded bg-gray-100 dark:bg-gray-700"
          />
          <button
            onClick={() => addData("pie")}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Adicionar
          </button>
        </div>
        {/* Chart */}
        <div className="h-96 w-full">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="label" outerRadius="70%">
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        {/* Lista */}
        <ul className="mt-3 space-y-1 text-sm">
          {pieData.map((d) => (
            <li key={d.label} className="flex justify-between">
              {d.label}: {d.value}
              <button
                onClick={() => removeData("pie", d.label)}
                className="px-2 py-1 bg-red-600 text-white rounded"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
