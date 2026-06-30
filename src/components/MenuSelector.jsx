import { useState } from "react";

export default function MenuSelector({
  data,
  selectedMenus,
  setSelectedMenus,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const allSelected = selectedMenus.length === data.length;

  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedMenus([]); // Uncheck all
    } else {
      setSelectedMenus(data.map((m) => m.menu)); // Check all
    }
  };

  return (
    <div className="menu-selector">
      <label>Pilih Menu:</label>

      <div className="menu-dropdown">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="menu-dropdown-btn"
        >
          {selectedMenus.length
            ? `Terpilih: ${selectedMenus.length} menu`
            : "Pilih menu..."}
          <span className="menu-dropdown-arrow">
            {dropdownOpen ? "▲" : "▼"}
          </span>
        </button>

        {dropdownOpen && (
          <div className="menu-checkboxes">
            {/* Checkbox Centang Semua */}
            <label
              className="menu-checkbox-label"
              style={{ fontWeight: "bold" }}
            >
              <input
                type="checkbox"
                checked={allSelected}
                onChange={handleSelectAll}
                className="menu-checkbox-input"
              />
              Centang Semua
            </label>

            {/* Daftar menu */}
            {data.map((m) => (
              <label key={m.menu} className="menu-checkbox-label">
                <input
                  type="checkbox"
                  value={m.menu}
                  checked={selectedMenus.includes(m.menu)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedMenus([...selectedMenus, m.menu]);
                    } else {
                      setSelectedMenus(
                        selectedMenus.filter((menu) => menu !== m.menu),
                      );
                    }
                  }}
                  className="menu-checkbox-input"
                />
                {m.menu}
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
