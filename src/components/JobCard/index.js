import {Link} from 'react-router-dom'
import {AiFillStar, AiOutlineEnvironment} from 'react-icons/ai'
import {MdWork} from 'react-icons/md'
import './index.css'

const JobCard = ({jobDetails}) => {
  const {
    id,
    company_logo_url: companyLogoUrl,
    employment_type: employmentType,
    job_description: jobDescription,
    location,
    package_per_annum: packagePerAnnum,
    rating,
    title,
  } = jobDetails

  return (
    <Link to={`/jobs/${id}`} className="job-card-link">
      <div className="job-card">
        <div className="job-header">
          <img src={companyLogoUrl} alt="company logo" className="job-logo" />
          <div className="job-title-rating">
            <h2 className="job-title">{title}</h2>
            <div className="job-rating">
              <AiFillStar className="star-icon" />
              <p>{rating}</p>
            </div>
          </div>
        </div>

        <div className="job-info-row">
          <div className="job-info">
            <AiOutlineEnvironment className="icon" />
            <p>{location}</p>

            <MdWork className="icon" />
            <p>{employmentType}</p>
          </div>
          <div className="job-info">
            <p>{packagePerAnnum}</p>
          </div>
        </div>

        <hr />

        <div className="job-description">
          <h3>Description</h3>
          <p>{jobDescription}</p>
        </div>
      </div>
    </Link>
  )
}

export default JobCard
