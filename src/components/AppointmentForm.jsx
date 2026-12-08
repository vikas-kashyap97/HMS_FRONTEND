import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { api, getErrorMessage, jsonConfig } from "../api";
import { Context } from "../context";

const departmentsArray = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Oncology",
  "Gynecology & Obstetrics",
  "Gastroenterology",
  "Endocrinology",
  "Pulmonology",
  "Nephrology",
  "Hematology",
  "Rheumatology",
  "Infectious Diseases",
  "Urology",
  "Ophthalmology",
  "Plastic Surgery",
  "Vascular Surgery",
  "Geriatrics",
  "Allergy & Immunology",
  "Psychiatry",
  "Radiology",
  "Physical Therapy",
  "Dermatology",
  "ENT",
];

const doctorKey = (doctor) => `${doctor.firstName} ${doctor.lastName}`;

const AppointmentForm = () => {
  const { isAuthenticated, authChecked } = useContext(Context);
  const navigateTo = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [nic, setNic] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [department, setDepartment] = useState("Pediatrics");
  const [doctorFirstName, setDoctorFirstName] = useState("");
  const [doctorLastName, setDoctorLastName] = useState("");
  const [address, setAddress] = useState("");
  const [hasVisited, setHasVisited] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    let ignore = false;
    const fetchDoctors = async () => {
      try {
        const { data } = await api.get("/user/doctors");
        // FIX: guard against a missing/invalid list (the original crashed on
        // `.filter` of undefined and had no error handling at all).
        if (!ignore) {
          setDoctors(Array.isArray(data?.doctors) ? data.doctors : []);
        }
      } catch (error) {
        if (!ignore) {
          setDoctors([]);
          toast.error(getErrorMessage(error));
        }
      }
    };
    fetchDoctors();
    return () => {
      ignore = true;
    };
  }, []);

  const departmentDoctors = doctors.filter(
    (doctor) => doctor?.doctorDepartment === department
  );
  const selectedDoctor =
    doctorFirstName || doctorLastName
      ? `${doctorFirstName} ${doctorLastName}`
      : "";

  const handleDoctorChange = (e) => {
    // FIX: look the doctor up instead of splitting the label on " ", which
    // broke for names containing spaces.
    const doctor = departmentDoctors.find((d) => doctorKey(d) === e.target.value);
    setDoctorFirstName(doctor?.firstName ?? "");
    setDoctorLastName(doctor?.lastName ?? "");
  };

  const handleAppointment = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // The backend only accepts appointments from logged-in patients.
    if (authChecked && !isAuthenticated) {
      toast.error("Please login to book an appointment.");
      navigateTo("/login");
      return;
    }

    setIsSubmitting(true);
    try {
      const { data } = await api.post(
        "/appointment/post",
        {
          firstName,
          lastName,
          email,
          phone,
          nic,
          dob,
          gender,
          appointment_date: appointmentDate,
          department,
          doctor_firstName: doctorFirstName,
          doctor_lastName: doctorLastName,
          hasVisited: Boolean(hasVisited),
          address,
        },
        jsonConfig
      );
      toast.success(data.message);
      navigateTo("/");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container form-component appointment-form">
      <h2>Appointment</h2>
      <form onSubmit={handleAppointment}>
        <div>
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="number"
            placeholder="Mobile Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div>
          <input
            type="number"
            placeholder="NIC"
            value={nic}
            onChange={(e) => setNic(e.target.value)}
          />
          <input
            type="date"
            placeholder="Date of Birth"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
        </div>
        <div>
          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input
            type="date"
            placeholder="Appointment Date"
            value={appointmentDate}
            onChange={(e) => setAppointmentDate(e.target.value)}
          />
        </div>
        <div>
          <select
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setDoctorFirstName("");
              setDoctorLastName("");
            }}
          >
            {departmentsArray.map((depart) => (
              <option value={depart} key={depart}>
                {depart}
              </option>
            ))}
          </select>
          <select
            value={selectedDoctor}
            onChange={handleDoctorChange}
            disabled={!department}
          >
            <option value="">Select Doctor</option>
            {departmentDoctors.map((doctor) => (
              <option
                value={doctorKey(doctor)}
                key={doctor._id ?? doctorKey(doctor)}
              >
                {doctor.firstName} {doctor.lastName}
              </option>
            ))}
          </select>
        </div>
        <textarea
          rows="10"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Address"
        />
        <div
          style={{
            gap: "10px",
            justifyContent: "flex-end",
            flexDirection: "row",
          }}
        >
          <p style={{ marginBottom: 0 }}>Have you visited before?</p>
          <input
            type="checkbox"
            checked={hasVisited}
            onChange={(e) => setHasVisited(e.target.checked)}
            style={{ flex: "none", width: "25px" }}
          />
        </div>
        <button
          type="submit"
          style={{ margin: "0 auto" }}
          disabled={isSubmitting}
        >
          GET APPOINTMENT
        </button>
      </form>
    </div>
  );
};

export default AppointmentForm;
