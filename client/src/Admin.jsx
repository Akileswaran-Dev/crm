function Admin() {
  return (
    <div>
      <h1>Admin Panel</h1>

      <input type="text" placeholder="Course Name" />
      <br />

      <input type="text" placeholder="Course Price" />
      <br />

      <button>Add Course</button>

      <hr />

      <h3>Course List</h3>

      <div className="course-card">
        <p>MERN Stack</p>

        <button>Edit</button>
        <button>Delete</button>
      </div>
    </div>
  );
}

export default Admin;