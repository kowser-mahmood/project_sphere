import { useState, useEffect } from "react";

const ROWS_PER_PAGE = 8;
const TOTAL_ENTRIES = 256000;

const STATUS_CYCLE = ["Active", "Inactive", "Blocked"];

const statusStyles = {
  Active: { background: "#e6f9f0", color: "#0f6e56", border: "1px solid #9fe1cb" },
  Inactive: { background: "#fcebeb", color: "#a32d2d", border: "1px solid #f7c1c1" },
  Blocked: { background: "#faeeda", color: "#854f0b", border: "1px solid #fac775" },
};

const StatusButton = ({ status, onClick }) => {
  const style = statusStyles[status] || statusStyles.Active;
  return (
    <button
      onClick={onClick}
      title="Click to change status"
      style={{
        ...style,
        padding: "5px 14px",
        borderRadius: "6px",
        fontSize: "13px",
        fontWeight: 500,
        minWidth: "82px",
        textAlign: "center",
        cursor: "pointer",
        transition: "opacity 0.15s, transform 0.1s",
        outline: "none",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.96)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {status}
    </button>
  );
};

const AllUserTable = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState("Newest");

  useEffect(() => {
    fetch("/data/all_user_table.json")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Failed to load users:", err));
  }, []);

  const totalPages = 40;

  const handleStatusToggle = (id) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        const nextIndex = (STATUS_CYCLE.indexOf(u.status) + 1) % STATUS_CYCLE.length;
        return { ...u, status: STATUS_CYCLE[nextIndex] };
      })
    );
  };

  const sorted = [...users].sort((a, b) => {
    if (sort === "A–Z") return a.name.localeCompare(b.name);
    if (sort === "Z–A") return b.name.localeCompare(a.name);
    if (sort === "Oldest") return a.id - b.id;
    return b.id - a.id;
  });

  const filtered = sorted.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.company.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.country.toLowerCase().includes(search.toLowerCase())
  );

  const pageNumbers = [1, 2, 3, 4];

  return (
    <div
      style={{
        fontFamily: "var(--font-sans, system-ui, sans-serif)",
        background: "var(--color-background-primary, #fff)",
        minHeight: "100vh",
        padding: "32px 40px",
        color: "var(--color-text-primary, #1a1a1a)",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "22px", fontWeight: 500, margin: "0 0 2px" }}>
          All Users
        </h1>
        <span
          style={{
            fontSize: "13px",
            color: "#3B6D11",
            fontWeight: 500,
          }}
        >
          Active Members
        </span>
      </div>

      {/* Toolbar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <div style={{ position: "relative", width: "220px" }}>
          <svg
            style={{
              position: "absolute",
              left: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              opacity: 0.4,
            }}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              width: "100%",
              paddingLeft: "34px",
              paddingRight: "12px",
              height: "36px",
              border: "0.5px solid var(--color-border-secondary, #ccc)",
              borderRadius: "8px",
              fontSize: "14px",
              background: "var(--color-background-secondary, #f5f5f5)",
              color: "var(--color-text-primary, #1a1a1a)",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{
            height: "36px",
            padding: "0 12px",
            border: "0.5px solid var(--color-border-secondary, #ccc)",
            borderRadius: "8px",
            fontSize: "14px",
            background: "var(--color-background-secondary, #f5f5f5)",
            color: "var(--color-text-primary, #1a1a1a)",
            cursor: "pointer",
          }}
        >
          <option>Newest</option>
          <option>Oldest</option>
          <option>A–Z</option>
          <option>Z–A</option>
        </select>
      </div>

      {/* Table */}
      <div
        style={{
          border: "0.5px solid var(--color-border-tertiary, #e8e8e8)",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px",
          }}
        >
          <thead>
            <tr
              style={{
                borderBottom: "0.5px solid var(--color-border-tertiary, #e8e8e8)",
              }}
            >
              {["Users Name", "Company", "Phone Number", "Email", "Country", "Status"].map(
                (col) => (
                  <th
                    key={col}
                    style={{
                      padding: "14px 20px",
                      textAlign: "left",
                      fontWeight: 400,
                      fontSize: "13px",
                      color: "var(--color-text-secondary, #888)",
                    }}
                  >
                    {col}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, idx) => (
              <tr
                key={user.id}
                style={{
                  borderBottom:
                    idx < filtered.length - 1
                      ? "0.5px solid var(--color-border-tertiary, #e8e8e8)"
                      : "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background =
                    "var(--color-background-secondary, #f9f9f9)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <td style={{ padding: "16px 20px", fontWeight: 400 }}>
                  {user.name}
                </td>
                <td
                  style={{
                    padding: "16px 20px",
                    color: "var(--color-text-secondary, #555)",
                  }}
                >
                  {user.company}
                </td>
                <td
                  style={{
                    padding: "16px 20px",
                    color: "var(--color-text-secondary, #555)",
                  }}
                >
                  {user.phone}
                </td>
                <td
                  style={{
                    padding: "16px 20px",
                    color: "var(--color-text-secondary, #555)",
                  }}
                >
                  {user.email}
                </td>
                <td
                  style={{
                    padding: "16px 20px",
                    color: "var(--color-text-secondary, #555)",
                  }}
                >
                  {user.country}
                </td>
                <td style={{ padding: "16px 20px" }}>
                  <StatusButton status={user.status} onClick={() => handleStatusToggle(user.id)} />
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    padding: "40px",
                    textAlign: "center",
                    color: "var(--color-text-secondary, #888)",
                  }}
                >
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "20px",
        }}
      >
        <span style={{ fontSize: "13px", color: "var(--color-text-secondary, #888)" }}>
          Showing data {(currentPage - 1) * ROWS_PER_PAGE + 1} to{" "}
          {Math.min(currentPage * ROWS_PER_PAGE, TOTAL_ENTRIES)} of{" "}
          {TOTAL_ENTRIES.toLocaleString()} entries
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            style={{
              width: "32px",
              height: "32px",
              border: "0.5px solid var(--color-border-secondary, #ccc)",
              borderRadius: "6px",
              background: "transparent",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
              opacity: currentPage === 1 ? 0.4 : 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-text-primary)",
            }}
          >
            ‹
          </button>

          {pageNumbers.map((n) => (
            <button
              key={n}
              onClick={() => setCurrentPage(n)}
              style={{
                width: "32px",
                height: "32px",
                border:
                  currentPage === n
                    ? "none"
                    : "0.5px solid var(--color-border-secondary, #ccc)",
                borderRadius: "6px",
                background: currentPage === n ? "#4F46E5" : "transparent",
                color:
                  currentPage === n
                    ? "#fff"
                    : "var(--color-text-primary, #1a1a1a)",
                fontSize: "13px",
                fontWeight: currentPage === n ? 500 : 400,
                cursor: "pointer",
              }}
            >
              {n}
            </button>
          ))}

          <span
            style={{
              fontSize: "13px",
              color: "var(--color-text-secondary)",
              padding: "0 4px",
            }}
          >
            ...
          </span>

          <button
            onClick={() => setCurrentPage(40)}
            style={{
              width: "32px",
              height: "32px",
              border:
                currentPage === 40
                  ? "none"
                  : "0.5px solid var(--color-border-secondary, #ccc)",
              borderRadius: "6px",
              background: currentPage === 40 ? "#4F46E5" : "transparent",
              color:
                currentPage === 40
                  ? "#fff"
                  : "var(--color-text-primary, #1a1a1a)",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            40
          </button>

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            style={{
              width: "32px",
              height: "32px",
              border: "0.5px solid var(--color-border-secondary, #ccc)",
              borderRadius: "6px",
              background: "transparent",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer",
              opacity: currentPage === totalPages ? 0.4 : 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-text-primary)",
            }}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
};

export default AllUserTable;