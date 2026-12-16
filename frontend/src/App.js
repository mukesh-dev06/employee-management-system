import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [loginData, setLoginData] = useState({
    username: "",
    password: ""
  });

  const [employees, setEmployees] = useState([]);

  const [employee, setEmployee] = useState({
    id: "",
    ename: "",
    salary: "",
    department: ""
  });

  useEffect(() => {
    if (isLoggedIn) {
      loadEmployees();
    }
  }, [isLoggedIn]);

  const handleLoginChange = (e) => {

  console.log(
    "Field:",
    e.target.name,
    "Value:",
    e.target.value
  );

  setLoginData(prev => ({
    ...prev,
    [e.target.name]: e.target.value
  }));

  };


  const login = () => {

  console.log("LOGIN DATA:", loginData);

  axios.post(
    "http://localhost:8080/authenticate",
    loginData
  )
  .then(response => {

    localStorage.setItem(
      "token",
      response.data.token
    );

    setIsLoggedIn(true);

  })
  .catch(error => {

    console.log(error);

    alert("Login Failed");

  });

  };

  const loginHardCodedNotInUse = () => {

    if (
      loginData.username === "admin" &&
      loginData.password === "admin123"
    ) {
      setIsLoggedIn(true);
    } else {
      alert("Invalid Username or Password");
    }

  };

  const logout = () => {
  if(window.confirm("Do you want to logout?")){
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setLoginData({
        username: "",
        password: ""
      });

  }

};

  const loadEmployees = () => {
    axios.get(
      "http://localhost:8080/employees",
    {
      headers: {
        Authorization:
          `Bearer ${localStorage.getItem("token")}`
      }
    }
  )
  .then((response) => {
      setEmployees(response.data);
  })
  .catch(() => {
      localStorage.removeItem("token");
      setEmployees([]);
      setIsLoggedIn(false);
      alert("Session expired. Please login again.");
  });
};

  const handleChange = (e) => {
      setEmployee(prev => ({
        ...prev,
        [e.target.name]: e.target.value
    }));

    

  };

  const addEmployee = () => {

    if (
      employee.ename === "" ||
      employee.salary === "" ||
      employee.department === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    axios
      .post("http://localhost:8080/employees", employee,
      {
          headers: {
            Authorization:
              `Bearer ${localStorage.getItem("token")}`
          }
      })
      .then(() => {

        loadEmployees();

        setEmployee({
          id: "",
          ename: "",
          salary: "",
          department: ""
        });

        alert("Employee Added Successfully");
      });

  };

  const editEmployee = (emp) => {

    setEmployee({
      id: emp.id,
      ename: emp.ename,
      salary: emp.salary,
      department: emp.department
    });

  };

  const updateEmployee = () => {

    if (
      employee.id === ""
    ) {
      alert("Please select an employee using Edit button");
      return;
    }

    if (
      employee.ename === "" ||
      employee.salary === "" ||
      employee.department === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    axios
      .put(
        `http://localhost:8080/employees/${employee.id}`,
        employee,
      {
        headers: {
        Authorization:
          `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then(() => {

        loadEmployees();

        setEmployee({
          id: "",
          ename: "",
          salary: "",
          department: ""
        });

        alert("Employee Updated Successfully");

      });

  };

  const removeEmployee = (id) => {

    if (window.confirm("Delete this employee?")) {

      axios.delete(
        `http://localhost:8080/employees/${id}`,
      {
        headers: {
        Authorization:
          `Bearer ${localStorage.getItem("token")}`
        }
      }
    )
    .then(() => {
      loadEmployees();
      alert("Employee Deleted Successfully");
    });

    }

  };

  if (!isLoggedIn) {

    return (

      <div
        style={{
          backgroundColor: "#d4edda",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        <div
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0px 0px 15px gray",
            width: "300px"
          }}
        >

          <h2 style={{ textAlign: "center" }}>
            Employee Login
          </h2>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={loginData.username}
            onChange={handleLoginChange}
            style={{ width: "100%",
              padding: "10px",
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "5px" }}
          />

          <br /><br />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleLoginChange}
            style={{ width: "100%",
              padding: "10px",
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: "5px" }}
          />

          <br /><br />

          <button
            onClick={login}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none"
            }}
          >
            Login
          </button>

        </div>

      </div>

    );

  }

  return (

    <div
      style={{
        padding: "20px",
        backgroundColor: "#d4edda",
        minHeight: "100vh"
      }}
    >

      <h1>Employee Management System</h1>

      <button onClick={logout}>
        Logout
      </button>

      <br /><br />

      <input
        type="text"
        name="ename"
        placeholder="Employee Name"
        value={employee.ename}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="salary"
        placeholder="Salary"
        value={employee.salary}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={employee.department}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={addEmployee}>
        Add Employee
      </button>

      {" "}

      <button onClick={updateEmployee}
              disabled={!employee.id}>
        Update Employee
      </button>

      <hr />

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Salary</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {employees.map((emp) => (

            <tr key={emp.id}>

              <td>{emp.id}</td>
              <td>{emp.ename}</td>
              <td>{emp.salary}</td>
              <td>{emp.department}</td>

              <td>

                <button
                  onClick={() => editEmployee(emp)}
                >
                  Edit
                </button>

                {" "}

                <button
                  onClick={() => removeEmployee(emp.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default App;