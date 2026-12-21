/* eslint-disable react-hooks/exhaustive-deps */
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  Table,
  TableContainer,
  Autocomplete,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import dayjs from "dayjs";
import { useFormik } from "formik";
import { useEffect, useState, useContext, useRef } from "react";
import axios from "axios";
import { baseUrl } from "../../../environment";
import CustomizedSnackbars from "../../../basic utility components/CustomizedSnackbars";
import { schoolreportsSchema } from "../../../yupSchema/schoolreportsSchema";
import { AuthContext } from "../../../context/AuthContext";

export default function Deletedata() {
  const { authenticated, user } = useContext(AuthContext);
  const [file, setFile] = useState(null);

  // CLEARING IMAGE FILE REFERENCE FROM INPUT
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(true);

  const [screenNames, setReportNames] = useState([]);
  const [selectedScreen, setSelectedScreen] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [sections, setSection] = useState([]);
  const [selectedSection, setSelectedSection] = useState(null);
  const [teachers, setTeacher] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [subjects, setSubject] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [examinations, setExamination] = useState([]);
  const [selectedExamination, setSelectedExamination] = useState(null);
  const [questionpapers, setQuestionpaper] = useState([]);
  const [selectedQuestionpaper, setSelectedQuestionpaper] = useState(null);
  const [isPrint, setPrint] = useState(false);
  const [isDataValid, setIsDataValid] = useState(true);
  const [dataError, setDataError] = useState("");
  const [isEdit, setEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedYear, setSelectedYear] = useState(null);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  // CONFIRMATION DIALOG STATE
  const [confirmOpen, setConfirmOpen] = useState(false);

  const years = Array.from({ length: 10 }, (_, i) => {
    const year = new Date().getFullYear() - i;
    return { label: `${year}-${year + 1}`, value: year };
  });

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleClearFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setFile(null);
  };

  const handleDelete = async () => {
    // if (!file) return alert("Select file");

    const formData = new FormData();
    // formData.append("file", file);

    try {
      if (selectedScreen?.screenId == "accountlevel") {
        await axios
          .post(`${baseUrl}/delete/delete_accountlevel`, formData)
          .then((resp) => {
            setMessage(resp.data.message);
            setType("success");
            handleClearFile();
          })
          .catch((e) => {
            setMessage(e.response.data.message);
            setType("error");
            console.log("Error, response admin section calls", e);
          });
      } else if (selectedScreen?.screenId == "accountledger") {
        await axios
          .post(`${baseUrl}/delete/delete_accountledger`, formData)
          .then((resp) => {
            setMessage(resp.data.message);
            setType("success");
            handleClearFile();
          })
          .catch((e) => {
            setMessage(e.response.data.message);
            setType("error");
            console.log("Error, response admin section calls", e);
          });
      } else if (selectedScreen?.screenId == "teacher") {
        await axios
          .post(`${baseUrl}/delete/delete_teacher`, formData)
          .then((resp) => {
            setMessage(resp.data.message);
            setType("success");
            handleClearFile();
          })
          .catch((e) => {
            setMessage(e.response.data.message);
            setType("error");
            console.log("Error, response admin section calls", e);
          });
      } else if (selectedScreen?.screenId == "parent") {
        await axios
          .post(`${baseUrl}/delete/delete_parent`, formData)
          .then((resp) => {
            setMessage(resp.data.message);
            setType("success");
            handleClearFile();
          })
          .catch((e) => {
            setMessage(e.response.data.message);
            setType("error");
            console.log("Error, response admin section calls", e);
          });
      } else if (selectedScreen?.screenId == "student") {
        await axios
          .post(`${baseUrl}/delete/delete_student`, formData)
          .then((resp) => {
            setMessage(resp.data.message);
            setType("success");
            handleClearFile();
          })
          .catch((e) => {
            setMessage(e.response.data.message);
            setType("error");
            console.log("Error, response admin section calls", e);
          });
      } else if (selectedScreen?.screenId == "class") {
        await axios
          .post(`${baseUrl}/delete/delete_class`, formData)
          .then((resp) => {
            setMessage(resp.data.message);
            setType("success");
            handleClearFile();
          })
          .catch((e) => {
            setMessage(e.response.data.message);
            setType("error");
            console.log("Error, response admin section calls", e);
          });
      } else if (selectedScreen?.screenId == "section") {
        await axios
          .post(`${baseUrl}/delete/delete_section`, formData)
          .then((resp) => {
            setMessage(resp.data.message);
            setType("success");
            handleClearFile();
          })
          .catch((e) => {
            setMessage(e.response.data.message);
            setType("error");
            console.log("Error, response admin section calls", e);
          });
      } else if (selectedScreen?.screenId == "allmasters") {
        await axios
          .post(`${baseUrl}/delete/delete_allmasters`, formData)
          .then((resp) => {
            setMessage(resp.data.message);
            setType("success");
            handleClearFile();
          })
          .catch((e) => {
            setMessage(e.response.data.message);
            setType("error");
            console.log("Error, response admin section calls", e);
          });
      } else if (selectedScreen?.screenId == "alltransactions") {
        await axios
          .post(`${baseUrl}/delete/delete_alltransactions`, formData)
          .then((resp) => {
            setMessage(resp.data.message);
            setType("success");
            handleClearFile();
          })
          .catch((e) => {
            setMessage(e.response.data.message);
            setType("error");
            console.log("Error, response admin section calls", e);
          });
      }
    } catch (err) {
      console.error(err);
      setMessage(err.response.data.message);
      setType("error");
    }
  };

  // CONFIRM DELETE
  const handleConfirmDelete = async () => {
    setConfirmOpen(false);
    await handleDelete();
  };

  const cancelEdit = () => {
    setEdit(false);
    Formik.resetForm();
  };

  // MESSAGE
  const [message, setMessage] = useState("");
  const [type, setType] = useState("succeess");

  const resetMessage = () => {
    setMessage("");
  };

  const initialValues = {
    screenId: "",
    class: "",
    section: "",
    teacher: "",
    subject: "",
    examination: "",
    questionpaper: "",
    student: "",
    fromDate: "",
    toDate: "",
    year: "",
  };

  const Formik = useFormik({
    initialValues: initialValues,
    // validationSchema: schoolreportsSchema,
    onSubmit: (values) => {
      if (!values.screenId) {
        setDataError("Select the Screen Name");
        setIsDataValid(false);
        return;
      }

      setIsDataValid(true);

      // OPEN CONFIRMATION DIALOG INSTEAD OF DIRECT DELETE
      setConfirmOpen(true);
    },
  });

  const [month, setMonth] = useState([]);
  const [year, setYear] = useState([]);

  const fetchScreenNames = async () => {
    try {
      const reportsData = [
        { screenId: "accountlevel", screenName: "Account Level" },
        { screenId: "accountledger", screenName: "Account Ledger" },
        { screenId: "teacher", screenName: "Teacher" },
        { screenId: "parent", screenName: "Parent" },
        { screenId: "class", screenName: "Class" },
        { screenId: "section", screenName: "Section" },
        { screenId: "student", screenName: "Student" },
        { screenId: "allmasters", screenName: "All Masters" },
        { screenId: "alltransactions", screenName: "All Transactions" },
      ];

      console.log("Report Names", reportsData);
      setReportNames(reportsData);
    } catch (error) {
      console.error("Error fetching Screen Names:", error);
    }
  };

  useEffect(() => {
    fetchScreenNames();
  }, [message]);

  return (
    <>
      {message && (
        <CustomizedSnackbars
          reset={resetMessage}
          type={type}
          message={message}
        />
      )}

      <Box>
        <Box component={"div"} sx={{}}>
          <Paper sx={{ padding: "20px", margin: "10px" }}>
            <Typography
              variant="h4"
              sx={{ fontWeight: "800", textAlign: "center" }}
            >
              Delete Data
            </Typography>

            <Box
              component="form"
              noValidate
              autoComplete="off"
              onSubmit={Formik.handleSubmit}
            >
              {!isDataValid && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {dataError}
                </Alert>
              )}

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    md: "1fr 1fr",
                  },
                  gap: 2,
                  mt: 2,
                }}
              >
                {/* ScreenNames */}
                <Box>
                  <Autocomplete
                    options={screenNames}
                    getOptionLabel={(option) => option.screenName}
                    value={selectedScreen}
                    onChange={(event, newValue) => {
                      setSelectedScreen(newValue);

                      Formik.setFieldValue(
                        "screenId",
                        newValue ? newValue.screenId : "",
                      );
                    }}
                    onBlur={() => Formik.setFieldTouched("screenId", true)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Select Screen Name"
                        placeholder="Search screen name..."
                        fullWidth
                        error={
                          Formik.touched.screenId &&
                          Boolean(Formik.errors.screenId)
                        }
                        helperText={
                          Formik.touched.screenId && Formik.errors.screenId
                        }
                      />
                    )}
                  />
                </Box>

                {/* FILE INPUT */}
                {/* <input
                  type="file"
                  accept=".xlsx, .xls"
                  onChange={handleFileChange}
                  inputRef={fileInputRef}
                /> */}
              </Box>

              <Box sx={{ marginTop: "10px" }} component={"div"}>
                <Button
                  type="submit"
                  sx={{ marginRight: "10px" }}
                  variant="contained"
                >
                  Submit
                </Button>

                {/* {isEdit && (
                  <Button
                    sx={{ marginRight: "10px" }}
                    variant="outlined"
                    onClick={cancelEdit}
                  >
                    Cancel Edit
                  </Button>
                )} */}
              </Box>
            </Box>
          </Paper>
        </Box>
      </Box>

      {/* DELETE CONFIRMATION DIALOG */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        aria-labelledby="delete-confirmation-title"
      >
        <DialogTitle id="delete-confirmation-title">
          Confirm Deletion
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete all records from{" "}
            <strong>{selectedScreen?.screenName}</strong>?
            <br />
            <br />
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setConfirmOpen(false)}
            color="primary"
            variant="outlined"
          >
            Cancel
          </Button>

          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
            autoFocus
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
