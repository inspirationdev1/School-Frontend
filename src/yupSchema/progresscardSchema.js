import * as yup from "yup";

export const progresscardSchema = yup.object({
  progresscard_name: yup
    .string()
    .min(3, "Must contain 3 character.")
    .required("progresscard Name is  required."),
  progresscard_code: yup.string().required("progresscard Code is  required."),
  docDate: yup.string().required("Doc Date is  required."),
  class: yup.string().required("Class  is  required."),
  section: yup.string().required("Section  is  required."),
  examination: yup.string().required("Examination is  required."),
  // student: yup.string().required("Student  is  required."),
  year: yup.string().required("Year is required"),
});
