import React, { useContext } from 'react'
import UserContext from '../context/userContext'
import { div } from 'framer-motion/client'

const Profile = () => {
  const { user } = useContext(UserContext)

  // if user is not login
  if (!user) {
    return <div>Plz Login</div>
  }

  return (
    <div>
      <h1>WELCOME</h1>
      <h2>Username : {user.username}</h2>
    </div>
  )

}

export default Profile