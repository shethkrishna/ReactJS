import React from 'react'
// import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom'

function Navbar() {

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">NewsApp</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {/* <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li> */}
              <li className="nav-item">
                <NavLink className="nav-link"
                  style={({ isActive }) => ({
                    color: isActive ? '#ff0000' : 'white',
                    fontWeight: isActive ? 'bold' : 'normal'
                  })} to="/">General</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link"
                  style={({ isActive }) => ({
                    color: isActive ? '#ff0000' : 'white',
                    fontWeight: isActive ? 'bold' : 'normal'
                  })} to="/business">Business</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link"
                  style={({ isActive }) => ({
                    color: isActive ? '#ff0000' : 'white',
                    fontWeight: isActive ? 'bold' : 'normal'
                  })} to="/entertainment">Entertainment</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link"
                  style={({ isActive }) => ({
                    color: isActive ? '#ff0000' : 'white',
                    fontWeight: isActive ? 'bold' : 'normal'
                  })} to="/health">Health</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link"
                  style={({ isActive }) => ({
                    color: isActive ? '#ff0000' : 'white',
                    fontWeight: isActive ? 'bold' : 'normal'
                  })} to="/science">Science</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link"
                  style={({ isActive }) => ({
                    color: isActive ? '#ff0000' : 'white',
                    fontWeight: isActive ? 'bold' : 'normal'
                  })} to="/sports">Sports</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link"
                  style={({ isActive }) => ({
                    color: isActive ? '#ff0000' : 'white',
                    fontWeight: isActive ? 'bold' : 'normal'
                  })} to="/technology">Technology</NavLink>
              </li>
            </ul>

          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
