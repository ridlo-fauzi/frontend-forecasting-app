import { useEffect, useState } from "react";
import UploadSection from "./components/UploadSection";
import {
  Top10Table,
  ForecastTable,
  MapeTable,
  MapeKategoriTable,
  RekomendasiTable,
} from "./components/Tables";
import {
  ForecastTestingChart,
  MapeMenuChart,
  ForecastNext7Chart,
} from "./components/Charts";
import "./App.css";
import MenuSelector from "./components/MenuSelector";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedMenusTesting, setSelectedMenusTesting] = useState([]); // menu yang dipilih
  const [selectedMenusFuture, setSelectedMenusFuture] = useState([]); // menu yang dipilih

  useEffect(() => {
    if (data?.forecast_testing) {
      setSelectedMenusTesting(data.forecast_testing.map((m) => m.menu));
    }
    if (data?.forecast) {
      setSelectedMenusFuture(data.forecast.map((m) => m.menu));
    }
  }, [data]);

  const handleUpload = async (file) => {
    setLoading(true);
    setError(null);
    setData(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${API_URL}/forecast`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Gagal memproses file. Pastikan format Excel benar.");
      }

      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="header-badge">SISTEM FORECASTING</div>
          <h1>Cafe DigiDreams</h1>
          <p>Prediksi penjualan & rekomendasi bahan baku berbasis WMA</p>
        </div>
      </header>

      <main className="main">
        <UploadSection onUpload={handleUpload} loading={loading} />

        {error && <div className="error-box">⚠️ {error}</div>}

        {loading && (
          <div className="loading-box">
            <div className="spinner" />
            <span>Memproses data...</span>
          </div>
        )}

        {data && (
          <div className="results">
            {/* Summary MAPE */}
            <div className="mape-summary">
              <div className="mape-card">
                <span className="mape-label">Rata-rata MAPE</span>
                <span className="mape-value">{data.avg_mape}%</span>
                <span
                  className={`mape-badge ${
                    data.kategori_avg === "Sangat Akurat"
                      ? "green"
                      : data.kategori_avg === "Baik"
                        ? "blue"
                        : "orange"
                  }`}
                >
                  {data.kategori_avg}
                </span>
              </div>
            </div>

            {/* Top 10 Table */}
            <Top10Table
              title="Top 10 Makanan"
              data={data.top10_makanan || []}
            />
            <Top10Table
              title="Top 10 Minuman"
              data={data.top10_minuman || []}
            />
            <Top10Table title="Top 10 Snack" data={data.top10_snack || []} />

            {/* Forecast Table + Grafik */}
            <ForecastTable data={data.forecast || []} />
            <h3>Data Testing vs Prediksi Testing</h3>

            <MenuSelector
              data={data.forecast_testing}
              selectedMenus={selectedMenusTesting}
              setSelectedMenus={setSelectedMenusTesting}
            />

            <ForecastTestingChart
              forecast={data.forecast_testing || []}
              actual={data.actual_testing || []}
              selectedMenus={selectedMenusTesting}
            />

            <MapeMenuChart mape={data.mape || []} />

            <MenuSelector
              data={data.forecast}
              selectedMenus={selectedMenusFuture}
              setSelectedMenus={setSelectedMenusFuture}
            />
            <ForecastNext7Chart
              forecast={data.forecast || []}
              selectedMenus={selectedMenusFuture}
            />
            {/* MAPE Table + Grafik */}
            <MapeTable data={data.mape || []} />
            <MapeKategoriTable data={data.mape_per_kategori || null} />

            {/* Rekomendasi Bahan Baku Table + Grafik */}
            {(data.rekomendasi || []).length > 0 && (
              <>
                <RekomendasiTable data={data.rekomendasi || []} />
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
