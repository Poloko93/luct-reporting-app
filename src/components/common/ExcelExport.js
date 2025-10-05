import React from 'react';
import * as XLSX from 'xlsx';

const ExcelExport = ({ data, filename, buttonText = "Export to Excel", className = "" }) => {
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  return (
    <button 
      className={`btn btn-success ${className}`}
      onClick={exportToExcel}
      disabled={!data || data.length === 0}
    >
      📊 {buttonText}
    </button>
  );
};

export default ExcelExport;