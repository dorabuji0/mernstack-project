import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';
import Table from 'react-bootstrap/Table';
import { Link } from 'react-router-dom';

function Home() {
  const [employee, setEmployee] = useState([])

  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/getemployees');
      setEmployee(res.data.employees); 
    } catch (err) {
      console.log(err);
    }
  };

  const deleteEMP = async (id) => {
    const emp = await axios.delete(`http://localhost:5000/delete/${id}`)
    console.log(emp)
    alert ("succesfully deleted")
    fetchData();
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>SI No</th>
            <th>Name</th>
            <th>Age</th>
            <th>Salary</th>
            <th>Designation</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employee.map((a, index) => (
            <tr key={a._id}>
              <td>{index + 1}</td>
              <td>{a.name}</td>
              <td>{a.age}</td>
              <td>{a.salary}</td>
              <td>{a.designation}</td>
              <td>
                <Link to={`/edit/${a._id}`} style={{textDecoration:'none'}}>
                  <Button variant="outline-primary">Edit</Button>
                </Link>
                <Button variant="outline-danger" className="ms-2" onClick={()=>deleteEMP(a._id) }>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>

      </Table>
    </div>
  )
}

export default Home