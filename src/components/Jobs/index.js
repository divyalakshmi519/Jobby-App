import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch} from 'react-icons/bs'

import Header from '../Header'
import JobCard from '../JobCard'
import ProfileSidebar from '../ProfileSidebar'
import FiltersGroup from '../FiltersGroup'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
  noJobs: 'NOJOBS',
}

class Jobs extends Component {
  state = {
    jobsList: [],
    jobsStatus: apiStatusConstants.initial,
    searchInput: '',
    employmentTypes: [],
    salaryRange: '',
    profile: null,
    profileStatus: apiStatusConstants.initial, // Needed for profile retry UI
  }

  componentDidMount() {
    this.getProfile()
    this.getJobs()
  }

  getProfile = async () => {
    this.setState({profileStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()

      if (response.ok) {
        const formattedProfile = {
          name: data.profile_details.name,
          profileImageUrl: data.profile_details.profile_image_url,
          shortBio: data.profile_details.short_bio,
        }
        this.setState({
          profile: formattedProfile,
          profileStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({profileStatus: apiStatusConstants.failure})
      }
    } catch {
      this.setState({profileStatus: apiStatusConstants.failure})
    }
  }

  getJobs = async () => {
    const {searchInput, employmentTypes, salaryRange} = this.state
    this.setState({jobsStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const employmentTypeQuery = employmentTypes.join(',')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypeQuery}&minimum_package=${salaryRange}&search=${searchInput}`

    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()

      if (response.ok) {
        if (data.jobs.length === 0) {
          this.setState({jobsStatus: apiStatusConstants.noJobs, jobsList: []})
        } else {
          this.setState({
            jobsStatus: apiStatusConstants.success,
            jobsList: data.jobs,
          })
        }
      } else {
        this.setState({jobsStatus: apiStatusConstants.failure})
      }
    } catch {
      this.setState({jobsStatus: apiStatusConstants.failure})
    }
  }

  // Retry profile API only
  onRetryProfile = () => {
    this.getProfile()
  }

  // Retry jobs API only
  onRetryJobs = () => {
    this.getJobs()
  }

  updateSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onSearchButtonClick = () => {
    this.getJobs()
  }

  updateEmploymentTypes = id => {
    this.setState(prevState => {
      const newTypes = prevState.employmentTypes.includes(id)
        ? prevState.employmentTypes.filter(type => type !== id)
        : [...prevState.employmentTypes, id]

      return {employmentTypes: newTypes}
    }, this.getJobs)
  }

  updateSalaryRange = id => {
    this.setState({salaryRange: id}, this.getJobs)
  }

  renderProfileLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height={50} width={50} />
    </div>
  )

  renderProfileFailureView = () => (
    <div className="error-view">
      <button
        type="button"
        onClick={this.onRetryProfile}
        className="retry-button"
      >
        Retry
      </button>
    </div>
  )

  renderProfileSidebar = () => {
    const {profile, profileStatus} = this.state
    switch (profileStatus) {
      case apiStatusConstants.inProgress:
        return this.renderProfileLoading()
      case apiStatusConstants.success:
        return <ProfileSidebar profile={profile} />
      case apiStatusConstants.failure:
        return this.renderProfileFailureView()
      default:
        return null
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height={50} width={50} />
    </div>
  )

  renderFailureView = () => (
    <div className="error-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="error-heading">Oops! Something Went Wrong</h1>
      <p className="error-description">
        We cannot seem to find the page you are looking for
      </p>
      <button className="retry-button" onClick={this.onRetryJobs} type="button">
        Retry
      </button>
    </div>
  )

  renderNoJobsView = () => (
    <div className="no-jobs-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="no-jobs-image"
      />
      <h1 className="no-jobs-heading">No Jobs Found</h1>
      <p className="no-jobs-description">
        We could not find any jobs. Try other filters
      </p>
    </div>
  )

  renderJobsList = () => {
    const {jobsList} = this.state
    return (
      <ul className="jobs-list">
        {jobsList.map(job => (
          <JobCard key={job.id} jobDetails={job} />
        ))}
      </ul>
    )
  }

  renderJobsContent = () => {
    const {jobsStatus} = this.state
    switch (jobsStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.success:
        return this.renderJobsList()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.noJobs:
        return this.renderNoJobsView()
      default:
        return null
    }
  }

  render() {
    const {searchInput, employmentTypes, salaryRange} = this.state

    return (
      <div className="jobs-main-container">
        <Header />
        <div className="jobs-page">
          <div className="filters-section">
            {/* Render profile sidebar with retry if failure */}
            {this.renderProfileSidebar()}

            <FiltersGroup
              updateEmploymentTypes={this.updateEmploymentTypes}
              updateSalaryRange={this.updateSalaryRange}
              activeSalaryRange={salaryRange}
              selectedEmploymentTypes={employmentTypes}
            />
          </div>

          <div className="jobs-section">
            <div className="search-bar">
              <input
                type="search"
                placeholder="Search jobs"
                value={searchInput}
                onChange={this.updateSearchInput}
                onKeyDown={event => {
                  if (event.key === 'Enter') {
                    this.getJobs()
                  }
                }}
              />
              <button
                type="button"
                className="search-button"
                onClick={this.onSearchButtonClick}
                data-testid="searchButton"
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobsContent()}
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
