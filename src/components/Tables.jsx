export function Top10Table({ title, data = [] }) {
  return (
    <div className="table-section">
      <div className="table-header">
        <span>🔥</span>
        <h2>{title}</h2>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Menu</th>
              <th>Total Terjual</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                <td className="num">#{row.ranking}</td>
                <td>{row.menu}</td>
                <td className="num">{row.total_terjual}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ForecastTable({ data = [] }) {
  return (
    <div className="table-section">
      <div className="table-header">
        <span>📈</span>
        <h2>Forecast Penjualan 7 Hari ke Depan</h2>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Kategori</th>
              <th>Menu</th>
              {["H1", "H2", "H3", "H4", "H5", "H6", "H7"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                <td>{row.kategori}</td>
                <td>{row.menu}</td>
                {["H1", "H2", "H3", "H4", "H5", "H6", "H7"].map((h) => (
                  <td key={h} className="num">
                    {row[h]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function MapeTable({ data = [] }) {
  const getBadge = (k) => {
    if (k === "Sangat Akurat") return "badge-sangat";
    if (k === "Baik") return "badge-baik";
    if (k === "Cukup") return "badge-cukup";
    return "badge-kurang";
  };

  return (
    <div className="table-section">
      <div className="table-header">
        <span>📊</span>
        <h2>Akurasi MAPE per Menu</h2>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Kategori</th>
              <th>Menu</th>
              <th>MAPE (%)</th>
              <th>Akurasi</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                <td>{row.kategori}</td>
                <td>{row.menu}</td>
                <td className="num">{row.mape}%</td>
                <td>
                  <span className={getBadge(row.kategori_label)}>
                    {row.kategori_label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function MapeKategoriTable({ data = null }) {
  const getBadge = (k) => {
    if (k === "Sangat Akurat") return "badge-sangat";
    if (k === "Baik") return "badge-baik";
    if (k === "Cukup") return "badge-cukup";
    return "badge-kurang";
  };

  if (!data) return null;

  return (
    <div className="table-section">
      <div className="table-header">
        <span>📊</span>
        <h2>Rata-rata MAPE per Kategori</h2>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Kategori</th>
              <th>Rata-rata MAPE (%)</th>
              <th>Akurasi</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(data).map(([kategori, row]) => (
              <tr key={kategori}>
                <td>{kategori}</td>
                <td className="num">{row.avg_mape}%</td>
                <td>
                  <span className={getBadge(row.kategori_label)}>
                    {row.kategori_label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function RekomendasiTable({ data = [] }) {
  return (
    <div className="table-section">
      <div className="table-header">
        <span>🛒</span>
        <h2>Rekomendasi Pembelian Bahan Baku (7 Hari)</h2>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Bahan</th>
              <th>Satuan</th>
              <th>Total Kebutuhan</th>
              <th>Stok</th>
              <th>Perlu Beli</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                <td>{row.bahan}</td>
                {/* Konversi ml → L dengan 2 desimal */}
                <td>{row.satuan === "ml" ? "Liter" : row.satuan}</td>
                <td className="num">
                  {row.satuan === "ml"
                    ? (
                        Math.round((row.total_kebutuhan_7hari / 1000) * 100) /
                        100
                      ).toFixed(2)
                    : row.total_kebutuhan_7hari}
                </td>
                <td className="num">
                  {row.satuan === "ml"
                    ? (
                        Math.round((row.stok_saat_ini / 1000) * 100) / 100
                      ).toFixed(2)
                    : row.stok_saat_ini}
                </td>
                <td className={row.perlu_beli > 0 ? "perlu-beli" : "cukup"}>
                  {row.perlu_beli > 0
                    ? row.satuan === "ml"
                      ? `⚠️ ${(Math.round((row.perlu_beli / 1000) * 100) / 100).toFixed(2)}`
                      : `⚠️ ${row.perlu_beli}`
                    : "✅ Cukup"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
