import "../App.css";

function Dashboard({ user, logout }) {
  return (
    <div className="layout">

      {/* Top Banner */}
      <div className="header">
        <h2>🎓 Alumni Connect Portal</h2>
        <div className="nav">
          <span>Careers</span>
          <span>Events</span>
          <span>Contribute</span>
          <span>Benefits</span>
        </div>
      </div>

      {/* Sidebar */}
      <div className="sidebar">
        <h3>Alumni Portal</h3>

        <ul>
          <li className="active">Dashboard</li>
          <li>Networking Hub</li>
          <li>Job Portal</li>
          <li>Donations</li>
          <li>Events</li>
          <li>Success Stories</li>
        </ul>

        <button className="logout" onClick={logout}>Logout</button>
      </div>

      {/* Main */}
      <div className="content">

        {/* Welcome Card */}
        <div className="welcome-card">
          <h2>Welcome, <span>{user.name}</span> 🎉</h2>
          <p>{user.email}</p>
          <p>{user.role}</p>
        </div>

        {/* Cards */}
        <div className="card-container">

          <div className="card">
            <h3>🤝 Networking Hub</h3>
            <p>Connect with alumni in your field</p>
            <button>Explore</button>
          </div>

          <div className="card">
            <h3>💼 Job Portal</h3>
            <p>Find jobs and internships</p>
            <button>Explore</button>
          </div>

          <div className="card">
            <h3>💰 Donations</h3>
            <p>Support college initiatives</p>
            <button>Donate</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;