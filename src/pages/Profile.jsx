import { useState } from "react"
import Navbar from "../components/navabr"
import { createData } from "../utils/api"

function Profile () {
    const [form, setForm] = useState({
        nama: "",
        email: ""
    })

    const handleChange = () => {
        setForm({...form, [event.target.name] : event.target.value})
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        try {
            const data = await createData(form)
            console.log(data)
            alert("Data berhasil di simpan")
        } catch (error) {
            alert(error)
        }
    }

    return(
        <>
        <Navbar/>
        <h2>profile</h2>

        <h2>BELAJAR POST API</h2>
        <form onSubmit={handleSubmit}>
            <label htmlFor="">nama :</label>
            <input type="text" name="nama" value={form.nama} onChange={handleChange}/>
            <label htmlFor="">email :</label>
            <input type="email" name="email" value={form.email} onChange={handleChange}/>
            <button type="submit">SEND</button>
        </form>
        </>
    )
}

export default Profile