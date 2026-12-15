import React, { useState } from 'react';
import {Link} from "react-router-dom";

import "../assets/css/followerlist.css";

const FollowersList = ({personaldata}) => {
//console.log(personaldata);

    return (
        <>
		
	
		
<div className={'followlistcontainer'} >

<div className={'profilecontainer'}>

<div className={'lefTpf'}>

<div className={'profile-avatar-container'} style={{height:"100%", width:"50px"}}>

	{(personaldata['image']) ? <img src={`${import.meta.env.VITE_PROD_API_URL}`+personaldata['image']} style={{ height: "100%",objectFit:"cover", width: "100%", borderRadius: "50%" }} loading={'lazy'} /> : <div className="profile-avatar-ring " style={{fontSize:"20px"}} >{personaldata['username'][0].toUpperCase() + personaldata['username'][1].toUpperCase()}</div>}
	
	</div>
	
	<div  className={'content'} >
	<div style={{width:"100%",overflow:"hidden"}} >
	
	<div  className={'textshortcut'}>
	<Link to={`/${personaldata['username']}`} className="ahref">{personaldata['displayname']}</Link>
	</div>
	<div style={{height:"5px", width:"100%"}}></div>
		<div  className={'textshortcut'}>@{personaldata['username']}</div>
			</div>
	</div>
	
	
	
	
	</div>
	
	<div style={{flex:"1 1 0%"}} align={'right'}>
		{(personaldata['id']===personaldata['loginid']) ? <button type={'button'} >Self</button> : <button type={'button'} >Message</button>}
	</div>

</div>



	</div>
		
	
		
	</>
    )
}

export default FollowersList;