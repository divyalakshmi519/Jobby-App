import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
  state = {username: '', password: '', showSubmitError: false, errorMsg: ''}

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSucess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSucess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, showSubmitError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <form className="bg-container" onSubmit={this.submitForm}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="login-logo-image"
        />
        <label htmlFor="userName" className="label-item">
          USERNAME
        </label>
        <input
          type="text"
          id="userName"
          className="input-box"
          value={username}
          onChange={this.onChangeUsername}
          placeholder="Username"
        />

        <label htmlFor="password" className="label-item">
          PASSWORD
        </label>
        <input
          type="password"
          id="password"
          className="input-box"
          value={password}
          onChange={this.onChangePassword}
          placeholder="Password"
        />
        <button type="submit" className="login-button">
          Login
        </button>
        {showSubmitError && <p className="error-msg">*{errorMsg}</p>}
      </form>
    )
  }
}

export default Login
