import './index.css'

const ProfileSidebar = ({profile}) => {
  if (!profile) return null

  const {name, profileImageUrl, shortBio} = profile

  return (
    <div className="profile-details-card">
      <img src={profileImageUrl} alt="profile" className="profile-image" />
      <h1 className="profile-name">{name}</h1>
      <p className="profile-job">{shortBio}</p>
    </div>
  )
}

export default ProfileSidebar
