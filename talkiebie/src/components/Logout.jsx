import React from 'react'

import { useNavigate } from "react-router-dom"

const Logout = () => {


    const navigate = useNavigate();

    React.useEffect(() => {





        fetch(`${import.meta.env.VITE_PROD_API_URL}/api/user/logout`, {

            credentials: "include",


        }).then((resp) => resp.json()).then((data) => {

            console.log(data);
            navigate('/login', { replace: true })


        }).catch((err) => console.log(err))



    }, [])

    return (






        <>




        </>
    )
}

export default Logout