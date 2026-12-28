import {
  Page,
  Text,
  View,
  Document,
  PDFViewer,
  PDFDownloadLink,
  Image,
} from "@react-pdf/renderer";
import { styles } from "./style";
import { Table, TD, TH, TR } from "@ag-media/react-pdf-table";
// import { tableData, totalData } from "./data";
import { useSearchParams } from "react-router-dom";
import { Typography } from "@mui/material";
import axios from "axios";
import moment from "moment";
import { baseUrl, frontendUrl, formatAmount } from "../../../environment";
import { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import dayjs from "dayjs";

export default function PromotrestudentPrint() {
  const [loading, setLoading] = useState(true);
  const [printPromotrestudent, setPrintPromotrestudent] = useState({});

  const [searchParams] = useSearchParams();

  const id = searchParams.get("id");

  useEffect(() => {
    const fetchPrintPromotrestudent = async () => {
      try {
        const bonafidecertificatePrintResponse = await axios.get(
          `${baseUrl}/bonafidecertificate/fetch-print/${id}`,
          { params: { id: id } },
        );
        console.log(
          "bonafidecertificatePrintResponse",
          bonafidecertificatePrintResponse.data.data,
        );
        setPrintPromotrestudent(bonafidecertificatePrintResponse.data.data);
        console.log("printPromotrestudent", printPromotrestudent);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching bonafidecertificate for print:", error);
      }
    };

    fetchPrintPromotrestudent();
  }, []);

  const PrintPDF = () => (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* 🔷 School Header */}
        {/* <View style={{ textAlign: "center", marginBottom: 20 }}>
                    <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                        {printPromotrestudent.school.school_name}
                    </Text>
                    <Text>
                        {printPromotrestudent.school.address},{" "}
                        {printPromotrestudent.school.city}
                    </Text>
                    <Text>
                        {printPromotrestudent.school.state} -{" "}
                        {printPromotrestudent.school.country}
                    </Text>
                </View> */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
            borderBottom: "1px solid #000",
            paddingBottom: 10,
          }}
        >
          {/* Logo */}
          <Image
            src={printPromotrestudent.school.school_image}
            style={{ width: 60, height: 60 }}
          />

          {/* Center Content */}
          <View style={{ flex: 1, alignItems: "center" }}>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>
              {printPromotrestudent.school.school_name}
            </Text>
            <Text>
              {printPromotrestudent.school.address},{" "}
              {printPromotrestudent.school.city}
            </Text>
            <Text>
              {printPromotrestudent.school.state} -{" "}
              {printPromotrestudent.school.country}
            </Text>
          </View>

          {/* Empty space for balance */}
          <View style={{ width: 60 }} />
        </View>

        {/* 🔷 Title */}
        <View style={{ alignItems: "center", marginBottom: 20 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              textDecoration: "underline",
            }}
          >
            BONAFIDE CERTIFICATE
          </Text>
        </View>

        {/* 🔷 Certificate Number & Date */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <Text>Ref No: {printPromotrestudent.siCode}</Text>
          <Text>
            Date: {dayjs(printPromotrestudent.docDate).format("DD/MM/YYYY")}
          </Text>
        </View>

        {/* 🔷 Main Content */}
        <View style={{ marginTop: 10, lineHeight: 1.6 }}>
          <Text>
            This is to certify that{" "}
            <Text style={{ fontWeight: "bold" }}>
              {printPromotrestudent.student.name}
            </Text>{" "}
            is a bonafide student of our school studying in{" "}
            <Text style={{ fontWeight: "bold" }}>
              Class {printPromotrestudent.class.class_name}
            </Text>{" "}
            for the academic year{" "}
            <Text style={{ fontWeight: "bold" }}>
              {printPromotrestudent.year} - {printPromotrestudent.year + 1}
            </Text>
            .
          </Text>

          <Text style={{ marginTop: 10 }}>
            As per the school records, his/her conduct has been{" "}
            <Text style={{ fontWeight: "bold" }}>
              {printPromotrestudent.status}
            </Text>
            .
          </Text>

          <Text style={{ marginTop: 10 }}>
            This certificate is issued upon request for official purposes.
          </Text>
        </View>

        {/* 🔷 Signature Section */}
        <View
          style={{
            marginTop: 60,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text>____________________</Text>
            <Text>Class Teacher</Text>
          </View>

          <View>
            <Text>____________________</Text>
            <Text>Principal</Text>
          </View>
        </View>
      </Page>
    </Document>
  );

  if (loading) {
    return <Typography>Loading...</Typography>;
  }
  return (
    <div className="flex-1 w-full">
      <div className="w-full h-[500px]">
        <PDFViewer width="100%" height="100%">
          <PrintPDF />
        </PDFViewer>
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <PDFDownloadLink
          document={<PrintPDF />}
          fileName="bonafidecertificate.pdf"
        >
          <button className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300">
            Download PDF
          </button>
        </PDFDownloadLink>
      </div>
    </div>
  );
}
