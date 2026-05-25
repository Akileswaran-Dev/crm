function User() {
  return (
    <div>
      <h1>User Panel</h1>

      <h3>Available Courses</h3>

      <div className="course-card">
        <p>MERN Stack</p>

        <button>View</button>
      </div>

      <div className="course-card">
        <p>React JS</p>

        <button>View</button>
      </div>
    </div>
  );
}

export default User;