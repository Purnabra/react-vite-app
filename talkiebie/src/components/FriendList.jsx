import React, { useState,useEffect,useContext } from 'react'
import "../assets/css/FriendList.css"
import AppContext from '../context/AppContext';
import FollowersList from "./FollowersList";
import EmptyList from "./EmptyList";



const FriendList = () => {

    const [activeTab, setActiveTab] = useState('following');
		const {personaldata,followingdata}=useContext(AppContext);
		
		useEffect(()=>{
			if(personaldata.length<1) return;
			
		//	console.log(personaldata);
			
			
		},[personaldata])
		

    return (
        <div className="friendlistcontainer">

            <div className="header">
                FRIENDS
            </div>

            <div className="hrdiv"></div>

            <div className="body">

                <div className="friendtabs">
				
				
				  <div
                        className={`friendtab ${activeTab === 'following' ? 'active' : ''}`}
                        onClick={() => setActiveTab('following')}
                    >
                        X FOLLOWING
                    </div>

                    <div
                        className={`friendtab ${activeTab === 'followers' ? 'active' : ''}`}
                        onClick={() => setActiveTab('followers')}
                    >
                        Y FOLLOWERS
						
											
							
						
						
						
						
						
                    </div>

                  

                </div>

                <div className="friendtabcontent">

                    {activeTab === 'followers' && (
                        <div className="followerscontent">
                            {/* Followers list goes here */}
							
							<div className={'followersList'}>
										{
											
												(personaldata.length>0) ? (
						personaldata.map((item,index)=>{
							
							return <div key={index} style={{borderTop:"1px solid #282828"}}>
								
								{<FollowersList    personaldata={item}/>}
							
							</div>
							
						})) : (<div  style={{borderTop:"1px solid #282828"}}><EmptyList type={'followers'}/></div>)
						}
							</div>
                        </div>
                    )}

                    {activeTab === 'following' && (
                        <div className="followingcontent">
                            {/* Following list goes here */}
								<div className={'followingList'}>
					
						
									{
										
										
										(followingdata.length>0) ? (
						followingdata.map((item,index)=>{
							
							return <div key={index} style={{borderTop:"1px solid #282828"}}>
								
								{<FollowersList    personaldata={item}/>}
							
							</div>
							
						})) : (<EmptyList type={'following'}/>)
						}
							</div>
                        </div>
                    )}

                </div>

            </div>

        </div>
    )
}

export default FriendList;
