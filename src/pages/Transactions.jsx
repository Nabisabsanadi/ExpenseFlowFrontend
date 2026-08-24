import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";

const empty = {
  amount: "",
  type: "Expense",
  category: "Food",
  account: "",
  note: "",
  date: new Date().toISOString().slice(0, 10),
  recurring: false,
  frequency: "Monthly",
};

export default function Transactions() {
  const [items, setItems] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [cats, setCats] = useState([]);

  const [f, setF] = useState({
    search: "",
    type: "",
    category: "",
    account: "",
    page: 1,
  });

  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [show, setShow] = useState(false);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [csvLoading, setCsvLoading] = useState(false);

  const [params] = useSearchParams();

  /* =========================================
     LOAD TRANSACTIONS
  ========================================= */

  const load = async () => {
    try {
      setLoading(true);

      const [transactions, accountsResponse, categories] =
        await Promise.all([
          api.get("/transactions", {
            params: {
              ...f,
              limit: 8,
            },
          }),

          api.get("/accounts"),

          api.get("/transactions/categories"),
        ]);

      setItems(transactions.data.items || []);
      setPages(transactions.data.pages || 1);

      setAccounts(accountsResponse.data || []);
      setCats(categories.data || []);
    } catch (error) {
      console.error("Failed to load transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [
    f.page,
    f.type,
    f.category,
    f.account,
    f.search,
  ]);

  /* =========================================
     OPEN ADD MODAL FROM URL
  ========================================= */

  useEffect(() => {
    if (params.get("add")) {
      setForm({
        ...empty,
        account: accounts[0]?._id || "",
      });

      setShow(true);
    }
  }, [params, accounts]);

  /* =========================================
     SUBMIT TRANSACTION
  ========================================= */

  const submit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        amount: Number(form.amount),
      };

      if (editing) {
        await api.put(
          "/transactions/" + editing,
          payload
        );
      } else {
        await api.post(
          "/transactions",
          payload
        );
      }

      setShow(false);
      setEditing(null);

      setForm({
        ...empty,
        account: accounts[0]?._id || "",
      });

      load();
    } catch (error) {
      console.error(
        "Transaction save failed:",
        error
      );

      alert(
        error?.response?.data?.message ||
          "Failed to save transaction"
      );
    }
  };

  /* =========================================
     DELETE TRANSACTION
  ========================================= */

  const del = async (id) => {
    if (!window.confirm("Delete transaction?")) {
      return;
    }

    try {
      await api.delete("/transactions/" + id);

      load();
    } catch (error) {
      console.error(
        "Transaction delete failed:",
        error
      );

      alert(
        error?.response?.data?.message ||
          "Failed to delete transaction"
      );
    }
  };

  /* =========================================
     DOWNLOAD CSV
  ========================================= */

  const downloadCSV = async () => {
    try {
      setCsvLoading(true);

      const response = await api.get(
        "/transactions/csv",
        {
          params: {
            search: f.search,
            type: f.type,
            category: f.category,
            account: f.account,
          },
          responseType: "blob",
        }
      );

      const blob = new Blob(
        [response.data],
        {
          type: "text/csv;charset=utf-8;",
        }
      );

      const url =
        window.URL.createObjectURL(blob);

      const link =
        document.createElement("a");

      link.href = url;
      link.setAttribute(
        "download",
        "transactions.csv"
      );

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(
        "CSV download failed:",
        error
      );

      alert(
        error?.response?.data?.message ||
          "CSV download failed"
      );
    } finally {
      setCsvLoading(false);
    }
  };

  /* =========================================
     EDIT TRANSACTION
  ========================================= */

  const editTransaction = (x) => {
    setEditing(x._id);

    setForm({
      ...x,
      amount: x.amount,
      account:
        x.account?._id ||
        x.account ||
        "",
      date: x.date
        ? x.date.slice(0, 10)
        : empty.date,
    });

    setShow(true);
  };

  /* =========================================
     OPEN ADD MODAL
  ========================================= */

  const openAdd = () => {
    setEditing(null);

    setForm({
      ...empty,
      account: accounts[0]?._id || "",
    });

    setShow(true);
  };

  /* =========================================
     CLOSE MODAL
  ========================================= */

  const closeModal = () => {
    setShow(false);
    setEditing(null);

    setForm({
      ...empty,
      account: accounts[0]?._id || "",
    });
  };

  return (
    <>
      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <div className="title">
        <div>
          <h1>Transactions</h1>

          <p>
            Search, filter and manage your money
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
        >
          + Add
        </button>
      </div>

      {/* =====================================
          FILTERS
      ===================================== */}

      <div className="card filters">

        <input
          type="search"
          placeholder="Search note/category/amount"
          value={f.search}
          onChange={(e) =>
            setF({
              ...f,
              search: e.target.value,
              page: 1,
            })
          }
        />

        <select
          value={f.type}
          onChange={(e) =>
            setF({
              ...f,
              type: e.target.value,
              page: 1,
            })
          }
        >
          <option value="">
            All types
          </option>

          <option value="Income">
            Income
          </option>

          <option value="Expense">
            Expense
          </option>
        </select>

        <select
          value={f.category}
          onChange={(e) =>
            setF({
              ...f,
              category: e.target.value,
              page: 1,
            })
          }
        >
          <option value="">
            All categories
          </option>

          {cats.map((c) => (
            <option
              key={c._id}
              value={c.name}
            >
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={f.account}
          onChange={(e) =>
            setF({
              ...f,
              account: e.target.value,
              page: 1,
            })
          }
        >
          <option value="">
            All accounts
          </option>

          {accounts.map((a) => (
            <option
              key={a._id}
              value={a._id}
            >
              {a.name}
            </option>
          ))}
        </select>

        {/* CSV BUTTON */}

        <button
          type="button"
          className="button"
          onClick={downloadCSV}
          disabled={csvLoading}
        >
          {csvLoading
            ? "Downloading..."
            : "CSV"}
        </button>
      </div>

      {/* =====================================
          TRANSACTIONS TABLE
      ===================================== */}

      <div className="card table">

        {/* Table Header */}

        <div className="thead">
          <span>
            Transaction
          </span>

          <span>
            Account
          </span>

          <span>
            Amount
          </span>

          <span>
            Actions
          </span>
        </div>

        {/* Loading */}

        {loading ? (
          <div className="empty">
            Loading transactions...
          </div>
        ) : items.length ? (

          items.map((x) => (
            <div
              className="trow"
              key={x._id}
            >

              {/* Transaction */}

              <span>
                <b>
                  {x.category}
                </b>

                <small>
                  {x.note ||
                    (x.date
                      ? x.date.slice(0, 10)
                      : "")}
                </small>
              </span>

              {/* Account */}

              <span>
                {x.account?.name ||
                  "—"}
              </span>

              {/* Amount */}

              <b
                className={
                  x.type === "Income"
                    ? "income"
                    : "expense"
                }
              >
                {x.type === "Income"
                  ? "+"
                  : "-"}
                ₹
                {Number(
                  x.amount || 0
                ).toFixed(2)}
              </b>

              {/* Actions */}

              <span className="transaction-actions">

                <button
                  type="button"
                  className="link"
                  onClick={() =>
                    editTransaction(x)
                  }
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="link danger"
                  onClick={() =>
                    del(x._id)
                  }
                >
                  Delete
                </button>

              </span>

            </div>
          ))

        ) : (

          <div className="empty">
            No matching transactions.
          </div>

        )}

        {/* =================================
            PAGINATION
        ================================= */}

        <div className="pager">

          <button
            type="button"
            disabled={f.page <= 1}
            onClick={() =>
              setF({
                ...f,
                page: f.page - 1,
              })
            }
          >
            Prev
          </button>

          <span>
            {f.page} / {pages}
          </span>

          <button
            type="button"
            disabled={f.page >= pages}
            onClick={() =>
              setF({
                ...f,
                page: f.page + 1,
              })
            }
          >
            Next
          </button>

        </div>
      </div>

      {/* =====================================
          ADD / EDIT MODAL
      ===================================== */}

      {show && (

        <div
          className="modal"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget
            ) {
              closeModal();
            }
          }}
        >

          <form
            className="card form"
            onSubmit={submit}
          >

            <h2>
              {editing
                ? "Edit"
                : "Add"}{" "}
              transaction
            </h2>

            {/* Amount */}

            <input
              aria-label="Amount"
              type="number"
              step="0.01"
              min="0"
              placeholder="Amount"
              required
              value={form.amount}
              onChange={(e) =>
                setForm({
                  ...form,
                  amount:
                    e.target.value,
                })
              }
            />

            {/* Type */}

            <select
              value={form.type}
              onChange={(e) =>
                setForm({
                  ...form,
                  type: e.target.value,
                  category:
                    e.target.value ===
                    "Income"
                      ? "Salary"
                      : "Food",
                })
              }
            >
              <option value="Expense">
                Expense
              </option>

              <option value="Income">
                Income
              </option>
            </select>

            {/* Category */}

            <select
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category:
                    e.target.value,
                })
              }
            >
              {cats
                .filter(
                  (c) =>
                    c.type ===
                    form.type
                )
                .map((c) => (
                  <option
                    key={c._id}
                    value={c.name}
                  >
                    {c.name}
                  </option>
                ))}
            </select>

            {/* Account */}

            <select
              required
              value={form.account}
              onChange={(e) =>
                setForm({
                  ...form,
                  account:
                    e.target.value,
                })
              }
            >
              <option value="">
                Select account
              </option>

              {accounts.map((a) => (
                <option
                  key={a._id}
                  value={a._id}
                >
                  {a.name}
                </option>
              ))}
            </select>

            {/* Date */}

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({
                  ...form,
                  date: e.target.value,
                })
              }
            />

            {/* Note */}

            <input
              placeholder="Note"
              value={form.note || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  note: e.target.value,
                })
              }
            />

            {/* Recurring */}

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={
                  !!form.recurring
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    recurring:
                      e.target.checked,
                  })
                }
                style={{
                  width: "auto",
                }}
              />

              Recurring
            </label>

            {/* Frequency */}

            {form.recurring && (

              <select
                value={form.frequency}
                onChange={(e) =>
                  setForm({
                    ...form,
                    frequency:
                      e.target.value,
                  })
                }
              >
                {[
                  "Daily",
                  "Weekly",
                  "Monthly",
                  "Yearly",
                ].map((x) => (
                  <option
                    key={x}
                    value={x}
                  >
                    {x}
                  </option>
                ))}
              </select>

            )}

            {/* Actions */}

            <div className="actions">

              <button
                type="button"
                className="secondary"
                onClick={closeModal}
              >
                Cancel
              </button>

              <button type="submit">
                {editing
                  ? "Update"
                  : "Save"}
              </button>

            </div>

          </form>

        </div>

      )}
    </>
  );
}