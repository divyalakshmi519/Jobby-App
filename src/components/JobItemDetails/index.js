import {Component} from 'react'
import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'
import {AiFillStar, AiOutlineEnvironment} from 'react-icons/ai'
import {MdWork} from 'react-icons/md'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class JobItemDetails extends Component {
  state = {
    job: null,
    similarJobs: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})

    const {match} = this.props
    const {id} = match.params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`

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
        const jobData = data.job_details
        const similarJobsData = data.similar_jobs

        const formattedJob = {
          id: jobData.id,
          companyLogoUrl: jobData.company_logo_url,
          companyWebsiteUrl: jobData.company_website_url,
          employmentType: jobData.employment_type,
          jobDescription: jobData.job_description,
          location: jobData.location,
          packagePerAnnum: jobData.package_per_annum,
          rating: jobData.rating,
          skills: jobData.skills,
          lifeAtCompany: jobData.life_at_company,
          title: jobData.title,
        }

        const formattedSimilarJobs = similarJobsData.map(job => ({
          id: job.id,
          companyLogoUrl: job.company_logo_url,
          title: job.title,
          rating: job.rating,
          jobDescription: job.job_description,
          location: job.location,
          employmentType: job.employment_type,
        }))

        this.setState({
          job: formattedJob,
          similarJobs: formattedSimilarJobs,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height={50} width={50} />
    </div>
  )

  renderFailure = () => (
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
      <button
        type="button"
        className="retry-button"
        onClick={this.getJobDetails}
      >
        Retry
      </button>
    </div>
  )

  renderJobDetails = () => {
    const {job, similarJobs} = this.state
    if (!job) return null

    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      skills,
      lifeAtCompany,
      title,
    } = job

    return (
      <div className="job-item-details-container">
        <Header />
        <div className="job-header">
          <img
            src={companyLogoUrl}
            alt="job details company logo"
            className="company-logo"
          />
          <div className="job-title-rating">
            <h1 className="job-title">{title}</h1>
            <div className="rating-container">
              <AiFillStar className="star-icon" />
              <p>{rating}</p>
            </div>
          </div>
        </div>

        <div className="job-info">
          <div className="info-item">
            <AiOutlineEnvironment className="icon" />
            <p>{location}</p>
          </div>
          <div className="info-item">
            <MdWork className="icon" />
            <p>{employmentType}</p>
          </div>
          <div className="info-item">
            <p>{packagePerAnnum}</p>
          </div>
        </div>

        <hr />

        <div className="description-section">
          <div className="description-header">
            <h2>Description</h2>
            <a
              href={companyWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="visit-link"
            >
              Visit
            </a>
          </div>
          <p>{jobDescription}</p>
        </div>

        <div className="skills-section">
          <h2>Skills</h2>
          <ul className="skills-list">
            {skills.map(skill => (
              <li key={skill.name} className="skill-item">
                <img
                  src={skill.image_url}
                  alt={skill.name}
                  className="skill-image"
                />
                <p>{skill.name}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="life-at-company-section">
          <h2>Life at Company</h2>
          <div className="life-content">
            <p>{lifeAtCompany.description}</p>
            <img
              src={lifeAtCompany.image_url}
              alt="life at company"
              className="life-image"
            />
          </div>
        </div>

        <div className="similar-jobs-section">
          <h2>Similar Jobs</h2>
          <ul className="similar-jobs-list">
            {similarJobs.map(similarJob => (
              <li key={similarJob.id} className="similar-job-card">
                <div className="job-header">
                  <img
                    src={similarJob.companyLogoUrl}
                    alt="similar job company logo"
                    className="company-logo"
                  />
                  <div className="job-title-rating">
                    <h3>{similarJob.title}</h3>
                    <div className="rating-container">
                      <AiFillStar className="star-icon" />
                      <p>{similarJob.rating}</p>
                    </div>
                  </div>
                </div>
                <h4>Description</h4>
                <p>{similarJob.jobDescription}</p>
                <div className="job-info">
                  <div className="info-item">
                    <AiOutlineEnvironment className="icon" />
                    <p>{similarJob.location}</p>
                  </div>
                  <div className="info-item">
                    <MdWork className="icon" />
                    <p>{similarJob.employmentType}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  render() {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.loading:
        return this.renderLoading()
      case apiStatusConstants.failure:
        return this.renderFailure()
      case apiStatusConstants.success:
        return this.renderJobDetails()
      default:
        return null
    }
  }
}

export default JobItemDetails
