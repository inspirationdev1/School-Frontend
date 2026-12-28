import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  Autocomplete,
  Alert,
} from "@mui/material";
import axios from "axios";
import { baseUrl } from "../../../environment";
import CustomizedSnackbars from "../../../basic utility components/CustomizedSnackbars";

export default function StudentSelection() {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [students, setStudents] = useState([]);

  const [selectedClassfrom, setSelectedClassfrom] = useState(null);
  const [selectedSectionfrom, setSelectedSectionfrom] = useState(null);
  const [selectedClassto, setSelectedClassto] = useState(null);
  const [selectedSectionto, setSelectedSectionto] = useState(null);

  const [selectedStudent, setSelectedStudent] = useState(null);

  const [error, setError] = useState("");

  // MESSAGE
  const [message, setMessage] = useState("");
  const [type, setType] = useState("succeess");
  const resetMessage = () => {
    setMessage("");
  };

  // Fetch Classes
  const fetchClass = async () => {
    try {
      const response = await axios.get(`${baseUrl}/class/fetch-all`);
      setClasses(response.data.data);
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  };

  // Fetch Sections
  const fetchSection = async () => {
    try {
      const response = await axios.get(`${baseUrl}/section/fetch-all`);
      setSections(response.data.data);
    } catch (error) {
      console.error("Error fetching sections:", error);
    }
  };

  // Fetch Students based on Class and Section
  const fetchStudents = async () => {
    if (!selectedClassfrom?._id || !selectedSectionfrom?._id) {
      setStudents([]);
      return;
    }

    try {
      const response = await axios.get(`${baseUrl}/student/fetch-with-query`, {
        params: {
          student_class: selectedClassfrom._id,
          section: selectedSectionfrom._id,
        },
      });

      setStudents(response.data.data);
    } catch (error) {
      console.error("Error fetching students:", error);
      setStudents([]);
    }
  };

  useEffect(() => {
    fetchClass();
    fetchSection();
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [selectedClassfrom, selectedSectionfrom]);

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedClassfrom) {
      setError("Please select a From class.");
      return;
    }

    if (!selectedSectionfrom) {
      setError("Please select a From section.");
      return;
    }

    if (!selectedClassto) {
      setError("Please select a To class.");
      return;
    }

    if (!selectedSectionto) {
      setError("Please select a To section.");
      return;
    }

    // if (!selectedStudent) {
    //   setError("Please select a student.");
    //   return;
    // }

    setError("");

    const data = {
      classfrom: selectedClassfrom._id,
      sectionfrom: selectedSectionfrom._id,
      classto: selectedClassto._id,
      sectionto: selectedSectionto._id,
    };

    if (selectedStudent) {
      data.student = selectedStudent._id;
    }

    console.log("Selected Student Details:", data);

    // Add your required submit functionality here
    axios
      .post(`${baseUrl}/student/promote-students`, data)
      .then((resp) => {
        console.log("Response after submitting admin casting", resp);
        setMessage(resp.data.message);
        setType("success");
      })
      .catch((e) => {
        setMessage(e.response.data.message);
        setType("error");
        console.log("Error, response admin casting calls", e);
      });
  };

  return (
    <>
      {message && (
        <CustomizedSnackbars
          reset={resetMessage}
          type={type}
          message={message}
        />
      )}

      <Box sx={{ p: 2 }}>
        <Paper sx={{ p: 3, maxWidth: "100%", mx: "auto" }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, mb: 3, textAlign: "center" }}
          >
            Promote Student
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "1fr 1fr 1fr",
              },
              gap: 2,
            }}
          >
            {/* From Select Class */}
            <Autocomplete
              options={classes}
              getOptionLabel={(option) => option.class_name || ""}
              value={selectedClassfrom}
              onChange={(event, newValue) => {
                setSelectedClassfrom(newValue);
                setSelectedSectionfrom(null);
                setSelectedStudent(null);
                setStudents([]);
                setError("");
              }}
              isOptionEqualToValue={(option, value) => option._id === value._id}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select From Class"
                  placeholder="Search class..."
                  fullWidth
                />
              )}
            />

            {/* From Select Section */}
            <Autocomplete
              options={sections}
              getOptionLabel={(option) => option.section_name || ""}
              value={selectedSectionfrom}
              onChange={(event, newValue) => {
                setSelectedSectionfrom(newValue);
                setSelectedStudent(null);
                setError("");
              }}
              isOptionEqualToValue={(option, value) => option._id === value._id}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select From Section"
                  placeholder="Search section..."
                  fullWidth
                />
              )}
            />

            {/* Select Student */}
            <Autocomplete
              options={students}
              getOptionLabel={(option) => option.name || ""}
              value={selectedStudent}
              onChange={(event, newValue) => {
                setSelectedStudent(newValue);
                setError("");
              }}
              disabled={!selectedClassfrom || !selectedSectionfrom}
              isOptionEqualToValue={(option, value) => option._id === value._id}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Student"
                  placeholder="Search student..."
                  fullWidth
                />
              )}
            />

            {/* To Select Class */}
            <Autocomplete
              options={classes}
              getOptionLabel={(option) => option.class_name || ""}
              value={selectedClassto}
              onChange={(event, newValue) => {
                setSelectedClassto(newValue);
                setSelectedSectionto(null);

                setError("");
              }}
              isOptionEqualToValue={(option, value) => option._id === value._id}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select To Class"
                  placeholder="Search class..."
                  fullWidth
                />
              )}
            />

            {/* To Select Section */}
            <Autocomplete
              options={sections}
              getOptionLabel={(option) => option.section_name || ""}
              value={selectedSectionto}
              onChange={(event, newValue) => {
                setSelectedSectionto(newValue);

                setError("");
              }}
              isOptionEqualToValue={(option, value) => option._id === value._id}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select To Section"
                  placeholder="Search section..."
                  fullWidth
                />
              )}
            />

            {/* Error Message */}
            {error && (
              <Box sx={{ gridColumn: "1 / -1" }}>
                <Alert severity="error">{error}</Alert>
              </Box>
            )}

            {/* Submit Button */}
            <Box sx={{ gridColumn: "1 / -1" }}>
              <Button type="submit" variant="contained">
                Submit
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </>
  );
}
