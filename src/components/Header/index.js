import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiFillHome} from 'react-icons/ai'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <nav className="navbar">
      <Link to="/" className="link-item">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="website-logo"
        />
      </Link>
      <ul className="nav-tabs">
        <Link to="/" className="link-item">
          <li className="tab-li-tem">Home</li>
        </Link>
        <Link to="/jobs" className="link-item">
          <li className="tab-li-tem">Jobs</li>
        </Link>
      </ul>
      <button className="logout-button" type="button" onClick={onClickLogout}>
        Logout
      </button>

      <ul className="mobile-icons">
        <li>
          <Link to="/" className="link-item">
            <AiFillHome className="header-icon" />
          </Link>
        </li>
        <li>
          <Link to="/jobs" className="link-item">
            <BsBriefcaseFill className="header-icon" />
          </Link>
        </li>
        <li>
          <button type="button" onClick={onClickLogout} className="icon-button">
            <FiLogOut className="header-icon" />
          </button>
        </li>
      </ul>
    </nav>
  )
}
export default withRouter(Header)
