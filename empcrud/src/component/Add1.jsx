import axios from "axios";
import React, { useState } from 'react'
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { useNavigate } from "react-router-dom";

function Add1() {

  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [salary, setSalary] = useState("")
  const [designation, setDesignation] = useState("")

  const navigate = useNavigate()

  const handlesubmit = async (e) => {
    e.preventDefault()

    try {
      const body = { name, age, salary, designation }

      await axios.post('http://localhost:5000/addemployee', body)

      alert('Employee created')
      navigate('/')

    } catch (err) {
      console.log(err)
      alert("Error creating employee")
    }
  }

  return (
    <div>
      <h1 className='text-center'>Add Employee</h1>

      <Form className='w-50 m-auto' onSubmit={handlesubmit}>

        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter Name"
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Age</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter Age"
            onChange={(e) => setAge(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Salary</Form.Label>
          <Form.Control
            type="number"
            placeholder="Salary"
            onChange={(e) => setSalary(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Designation</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter designation"
            onChange={(e) => setDesignation(e.target.value)}
          />
        </Form.Group>

        <Button type="submit" variant="primary">Submit</Button>

      </Form>
    </div>
  )
}

export default Add1