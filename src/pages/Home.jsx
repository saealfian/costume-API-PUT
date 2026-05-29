import { useEffect, useState } from 'react'
import Navbar from '../components/navabr'
import '../styles/App.css'
import { getData } from '../utils/api'

function Home() {

  const [users, setUsers] = useState([])

  const fetchUser = async () => {
    try {
      const data = await getData()
      setUsers(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  return (
    <>
    <Navbar/>
    <h2>Home</h2>
    <h2>BELAJAR GET API</h2>
    {
      users?.map((user, index) => (
        <>
        <div>------------------------------</div>
        <div>
          <p>{user.name}</p>
          <p>{user.username}</p>
          <p>{user.email}</p>
        </div>
        </>
      ))
    }
    </>
  )
}

export default Home
