"use client";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function ExportButtons() {
  const exportPDF = async () => {
    const dashboard =
      document.getElementById("dashboard-root");

    if (!dashboard) return;

    const canvas = await html2canvas(
      dashboard,
      {
        scale: 2,
      }
    );

    const imgData =
      canvas.toDataURL("image/png");

    const pdf = new jsPDF(
      "landscape",
      "mm",
      "a4"
    );

    const pdfWidth =
      pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (canvas.height * pdfWidth) /
      canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save(
      "Portfolio-Analytics-Dashboard.pdf"
    );
  };

  const exportCSV = () => {
    const csvData = [
      [
        "Metric",
        "Value",
      ],
      [
        "AUM",
        "$45.2B",
      ],
      [
        "YTD Return",
        "12.8%",
      ],
      [
        "Sharpe Ratio",
        "1.85",
      ],
      [
        "Alpha",
        "2.3%",
      ],
    ];

    const csvContent =
      csvData
        .map((row) =>
          row.join(",")
        )
        .join("\n");

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url =
      window.URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      "portfolio-metrics.csv";

    link.click();
  };

  const exportPNG = async () => {
    const dashboard =
      document.getElementById("dashboard-root");

    if (!dashboard) return;

    const canvas = await html2canvas(
      dashboard,
      {
        scale: 2,
      }
    );

    const link =
      document.createElement("a");

    link.download =
      "portfolio-dashboard.png";

    link.href =
      canvas.toDataURL("image/png");

    link.click();
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={exportPDF}
        aria-label="Export Dashboard PDF"
        className="
          flex items-center gap-2
          px-4 py-2
          bg-red-500
          hover:bg-red-600
          text-white
          rounded-lg
          shadow-md
          transition-all
          duration-200
          hover:scale-105
        "
      >
        📄 Export PDF
      </button>

      <button
        onClick={exportCSV}
        aria-label="Export Dashboard CSV"
        className="
          flex items-center gap-2
          px-4 py-2
          bg-green-500
          hover:bg-green-600
          text-white
          rounded-lg
          shadow-md
          transition-all
          duration-200
          hover:scale-105
        "
      >
        📊 Export CSV
      </button>

      <button
        onClick={exportPNG}
        aria-label="Export Dashboard PNG"
        className="
          flex items-center gap-2
          px-4 py-2
          bg-blue-500
          hover:bg-blue-600
          text-white
          rounded-lg
          shadow-md
          transition-all
          duration-200
          hover:scale-105
        "
      >
        🖼 Export PNG
      </button>
    </div>
  );
}