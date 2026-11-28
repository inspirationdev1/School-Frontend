import {
  Page,
  Text,
  View,
  Document,
  PDFViewer,
  PDFDownloadLink,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";
import { Table, TD, TH, TR } from "@ag-media/react-pdf-table";
import { useSearchParams } from "react-router-dom";
import { Typography } from "@mui/material";
import axios from "axios";
import moment from "moment";
import { baseUrl, frontendUrl, formatAmount } from "../../../environment";
import { useState, useEffect, Fragment } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import dayjs from "dayjs";
import CustomizedSnackbars from "../../../basic utility components/CustomizedSnackbars";

export default function InventoryBalanceListReportPrint() {
  const [loading, setLoading] = useState(true);
  const [printData, setPrintData] = useState([]);
  const [pdfUrl, setPdfUrl] = useState(null);

  const [reportHeader, setReportHeader] = useState({});
  const [rows, setRows] = useState([]);
  const [date, setDate] = useState(new dayjs(Date()).format("YYYY-MM-DD"));

  const [searchParams] = useSearchParams();

  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);

  const [isDataFound, setIsDataFound] = useState(false);

  const [message, setMessage] = useState("");
  const [type, setType] = useState("succeess");
  const [excelLoading, setExcelLoading] = useState(false);

  const resetMessage = () => {
    setMessage("");
  };

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      const params = new URLSearchParams(window.location.search);

      const dataParam = params.get("data");

      if (dataParam) {
        const data = JSON.parse(decodeURIComponent(dataParam));

        let paramsRpt = {};
        setSelectedClass(data?.class);
        if (data?.class) {
          paramsRpt.class = data?.class;
        }
        setSelectedSection(data?.section);
        if (data?.section) {
          paramsRpt.section = data?.section;
        }

        if (data?.fromDate) {
          paramsRpt.fromDate = data?.fromDate;
        }
        if (data?.toDate) {
          paramsRpt.toDate = data?.toDate;
        }
        paramsRpt.requesttype = "PDF";

        const response = await axios.post(
          `${baseUrl}/schoolreports/inventorybalance-list-print`,
          {}, // body (empty or your params)
          {
            params: paramsRpt, // ✅ query params
            responseType: "blob", // ✅ CORRECT PLACE
          },
        );

        const blob = new Blob([response.data], {
          type: "application/pdf",
        });

        setIsDataFound(true);
        const url = URL.createObjectURL(blob);

        setPdfUrl(url); // ✅ show in page
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      setIsDataFound(false);
    }
  };

  const downloadReportExcel = async () => {
    try {
      setExcelLoading(true);

      const params = new URLSearchParams(window.location.search);
      const dataParam = params.get("data");

      let data = {};

      if (dataParam) {
        data = JSON.parse(decodeURIComponent(dataParam));
      }

      let paramsRpt = {};

      if (data?.class) {
        paramsRpt.class = data.class;
      }

      if (data?.section) {
        paramsRpt.section = data.section;
      }

      if (data?.fromDate) {
        paramsRpt.fromDate = data.fromDate;
      }

      if (data?.toDate) {
        paramsRpt.toDate = data.toDate;
      }

      paramsRpt.requesttype = "EXL";

      const reportResponse = await axios.post(
        `${baseUrl}/schoolreports/inventorybalance-list-print`,
        {},
        {
          params: paramsRpt,
        },
      );

      console.log("Excel API Response:", reportResponse.data);

      const reportData = reportResponse?.data?.data || [];

      if (!Array.isArray(reportData) || reportData.length === 0) {
        setMessage("No Data Found");
        setType("error");
        return;
      }

      const sheetData = [
        [
          "Item Name",
          "Item Code",
          "Opening Balance",
          "Purchase",
          "Stock Issue",
          "Balance",
        ],
      ];

      reportData.forEach((row) => {
        sheetData.push([
          row?.name || "",
          row?.code || "",
          Number(row?.openingbalance) || 0,
          Number(row?.purchase) || 0,
          Number(row?.stockissue) || 0,
          Number(row?.balance) || 0,
        ]);
      });

      const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

      const workbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(workbook, worksheet, "InventoryBalanceList");

      XLSX.writeFile(
        workbook,
        `InventoryBalanceList_${dayjs().format("YYYY-MM-DD_HH-mm-ss")}.xlsx`,
      );
    } catch (error) {
      console.error("Excel Download Error:", error);

      setMessage("Unable to download Excel report");
      setType("error");
    } finally {
      setExcelLoading(false);
    }
  };

  if (loading) {
    return <Typography>Loading...</Typography>;
  }
  return (
    <>
      {message && (
        <CustomizedSnackbars
          reset={resetMessage}
          type={type}
          message={message}
        />
      )}
      <div className="w-full max-w-none mx-0 my-2">
        <div className="w-full h-[600px]">
          {pdfUrl ? (
            <iframe
              src={`${pdfUrl}#zoom=page-width`}
              width="100%"
              height="100%"
              style={{ border: "none" }}
            />
          ) : (
            <Typography>Loading PDF...</Typography>
          )}
        </div>

        {pdfUrl && (
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => {
                const link = document.createElement("a");
                link.href = pdfUrl;
                link.download = "InventoryBalancelist.pdf";
                link.click();
              }}
              className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300"
            >
              Download PDF
            </button>

            <button
              type="button"
              className="flex items-center bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition duration-300"
              onClick={downloadReportExcel}
              disabled={excelLoading}
            >
              {excelLoading ? "Generating Excel..." : "Download Excel"}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
