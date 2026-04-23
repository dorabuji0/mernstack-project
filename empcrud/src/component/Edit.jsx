import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { useNavigate, useParams } from 'react-router-dom';

function Edit() {

  const navigate = useNavigate()
  const { id } = useParams();
  console.log(id);
  

  const [ename, setName] = useState("");
  const [age, setAge] = useState("");
  const [desig, setDesig] = useState("");
  const [salary, setSalary] = useState("");

  const editEmployee = async () => {
    const { data } = await axios.get(`http://localhost:5000/oneEmp/${id}`);

    setName(data.employeedata.name);
    setAge(data.employeedata.age);
    setDesig(data.employeedata.designation);
    setSalary(data.employeedata.salary);
  };

  const updateEmployee = async (e) => {
    e.preventDefault();

    try {
      const emplo = await axios.put(`http://localhost:5000/update/${id}`, {
        name: ename,
        age,
        designation: desig,
        salary
      });

      navigate("/");
      alert(emplo.data.message);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    editEmployee();
  }, []);

  return (
    <div>
      <h1 className='text-center'>Edit</h1>

      <Form className='w-50 m-auto' onSubmit={updateEmployee}>

        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type='text'
            value={ename}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Age</Form.Label>
          <Form.Control
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Salary</Form.Label>
          <Form.Control
            type="number"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Designation</Form.Label>
          <Form.Control
            type="text"
            value={desig}
            onChange={(e) => setDesig(e.target.value)}
          />
        </Form.Group>

        <Button type="submit" variant="primary">Submit</Button>

      </Form>
    </div>
  );
}

export default Edit;