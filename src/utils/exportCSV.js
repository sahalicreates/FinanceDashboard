export function exportCSV(data) {
  const csv = [
    ["Date","Category","Amount","Type"],
    ...data.map(t => [t.date, t.category, t.amount, t.type])
  ]
  .map(e => e.join(","))
  .join("\n");

  const blob = new Blob([csv]);
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "transactions.csv";
  link.click();
}