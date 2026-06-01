import React, { useState, useEffect } from 'react';

function App() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch employee data from API on initial render
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch(
          'https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json'
        );
        if (!response.ok) {
          throw new Error('Failed to fetch');
        }
        const data = await response.json();
        setEmployees(data);
      } catch (error) {
        alert('failed to fetch data');
      }
    };

    fetchEmployees();
  }, []);

  // Pagination bounds and slicing
  const rowsPerPage = 10;
  const totalPages = Math.max(1, Math.ceil(employees.length / rowsPerPage));

  // Slice the employee array for the active page
  const currentRows = employees.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Pagination navigation handlers
  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Employee Data Table</h1>
      </header>

      {/* Employee Data Table */}
      <main className="table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>

      {/* Pagination Controls */}
      <footer className="pagination-footer">
        <button 
          onClick={handlePrevious} 
          disabled={currentPage === 1}
          className="nav-button"
        >
          Previous
        </button>
        <button className="page-number-button" disabled>
          {currentPage}
        </button>
        <button 
          onClick={handleNext} 
          disabled={currentPage === totalPages}
          className="nav-button"
        >
          Next
        </button>
      </footer>
    </div>
  );
}

export default App;
