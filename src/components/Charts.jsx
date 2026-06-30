import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

// Atur font default global
ChartJS.defaults.font.family = "DM Sans"; // atau 'inherit'
ChartJS.defaults.font.size = 12;
ChartJS.defaults.font.weight = "normal";

// 1️⃣ Forecast vs Actual Testing
export function ForecastTestingChart({
  forecast = [],
  actual = [],
  selectedMenus = [],
}) {
  if (!forecast.length || !actual.length) return null;

  const labels = ["H1", "H2", "H3", "H4", "H5", "H6", "H7"];

  const filteredForecast = selectedMenus.length
    ? forecast.filter((m) => selectedMenus.includes(m.menu))
    : [];

  const filteredActual = selectedMenus.length
    ? actual.filter((a) => selectedMenus.includes(a.menu))
    : [];

  const datasets = filteredForecast
    .map((menu, idx) => {
      const actualMenu = filteredActual.find((a) => a.menu === menu.menu);
      return [
        {
          label: `${menu.menu} (Forecast)`,
          data: labels.map((h) => menu[h] || 0),
          borderColor: `hsl(${(idx * 50) % 360},70%,50%)`,
          backgroundColor: "transparent",
          tension: 0.3,
        },
        {
          label: `${menu.menu} (Actual)`,
          data: labels.map((h) => (actualMenu ? actualMenu[h] : 0)),
          borderColor: `hsl(${(idx * 50 + 25) % 360},70%,30%)`,
          borderDash: [5, 5],
          backgroundColor: "transparent",
          tension: 0.3,
        },
      ];
    })
    .flat();

  return (
    <div
      className="chart-section"
      style={{ overflowX: "auto", marginTop: "20px" }}
    >
      <Line
        data={{ labels, datasets }}
        options={{
          responsive: true,
          plugins: {
            legend: {
              display: false, // legend disembunyikan agar semua garis langsung tampil
            },
            tooltip: {
              enabled: true, // tooltip tetap muncul saat hover
            },
          },
          scales: {
            x: {
              ticks: { maxRotation: 90, minRotation: 45 }, // label X-axis rotasi
            },
          },
        }}
      />
      {/* Custom caption / keterangan */}
      <div className="chart-caption">
        {datasets.map((d, idx) => (
          <span key={idx} className="caption-item">
            <span
              className="caption-color-box"
              style={{ backgroundColor: d.borderColor }}
            />
            {d.label.replace(" (Forecast)", "")}
          </span>
        ))}
      </div>
    </div>
  );
}

// 2️⃣ MAPE per Menu
export function MapeMenuChart({ mape = [] }) {
  if (!mape.length) return null;
  const top30 = mape.slice(0, 30); // Top 10 menu untuk chart
  const labels = top30.map((x) => x.menu);
  const dataValues = top30.map((x) => x.mape);
  const backgroundColors = top30.map((x) => {
    if (x.kategori === "Makanan") return "#2196f3";
    if (x.kategori === "Minuman") return "#4caf50";
    if (x.kategori === "Snack") return "#ff9800";
    return "#9e9e9e";
  });
  return (
    <div className="chart-section">
      <h3>MAPE per Menu</h3>
      <Bar
        data={{
          labels,
          datasets: [
            {
              label: "MAPE (%)",
              data: dataValues,
              backgroundColor: backgroundColors,
            },
          ],
        }}
        options={{ responsive: true, plugins: { legend: { display: false } } }}
      />
    </div>
  );
}

// 3️⃣ Forecast 7 Hari ke Depan
export function ForecastNext7Chart({ forecast = [], selectedMenus = [] }) {
  if (!forecast.length) return null;

  const labels = ["H1", "H2", "H3", "H4", "H5", "H6", "H7"];

  // Filter dataset sesuai menu yang dipilih
  const datasets = forecast
    .filter((menu) => selectedMenus.includes(menu.menu))
    .map((menu, idx) => ({
      label: menu.menu,
      data: labels.map((h) => menu[h]),
      borderColor: `hsl(${(idx * 50) % 360},70%,50%)`,
      backgroundColor: "transparent",
      tension: 0.3,
    }));

  return (
    <div
      className="chart-section"
      style={{ overflowX: "auto", marginTop: "20px" }}
    >
      <h3>Forecast 7 Hari ke Depan</h3>
      <Line
        data={{ labels, datasets }}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false }, // Legend disembunyikan
            tooltip: { enabled: true },
          },
          scales: {
            x: {
              ticks: {
                maxRotation: 90,
                minRotation: 45,
                font: { family: "DM Sans", size: 12, weight: "normal" },
              },
            },
            y: {
              ticks: {
                font: { family: "DM Sans", size: 12, weight: "normal" },
              },
            },
          },
        }}
      />
      {/* Custom caption / keterangan */}
      <div className="chart-caption">
        {datasets.map((d, idx) => (
          <span key={idx} className="caption-item">
            <span
              className="caption-color-box"
              style={{ backgroundColor: d.borderColor }}
            />
            {d.label.replace(" (Forecast)", "")}
          </span>
        ))}
      </div>
    </div>
  );
}
