import React, { useState, useRef, useEffect,useContext } from 'react'

import { useParams } from "react-router-dom"
import PostCard from './PostCard';

import '../assets/css/PostFeed.css';
import AppContext from '../context/AppContext';
import {CreateRoom} from '../services/ChatService';


export default function ProfileAbout({ creators, subscribedIds, onSubscribe }) {

    const [loading, setLoading] = React.useState(true);


    const [posts, setPosts] = React.useState([]);
    const [imagesrc, setimagesrc] = useState(null);
    const [bgimagesrc, bgsetimagesrc] = useState('/img/bgimage.webp');
    const getCreator = (id) => creators.find((c) => c.id === id);
    const { string } = useParams();
    const [biodata, setbiodata] = useState({});
    const biotext = useRef(null);
    const [iscollapsed, setiscollapsed] = useState(false);
    const [showmorebutton, setshowmorebutton] = useState(false);
	const {setpersonaldata,setfollowingdata}=useContext(AppContext);
	
    const [isfollowed, setisfollowed] = useState(null);


    useEffect(() => {


        if (loading) return;

        // console.log(biotext.current.scrollHeight);


        /*  const lineHeight = parseFloat(
            window.getComputedStyle(biotext.current).lineHeight
        );*/
        const lineHeight = parseInt(window.getComputedStyle(biotext.current).lineHeight);

        console.log(lineHeight);

        if (biotext.current.scrollHeight > lineHeight + 10) { setshowmorebutton(true); }



        //  console.log(biotext.current.scrollHeight);


    }, [loading])


    React.useEffect(() => {


        //console.log(biotext.current);


        fetch(`${import.meta.env.VITE_PROD_API_URL}/api/chat/pf/${string}`, { credentials: 'include' }).then(res => res.json()).then(data => {

             console.log(data);

            if (!data.status) return;
            if (data.data[0]['image'] != '' && data.data[0]['image'] !== null) {

                setimagesrc(`${import.meta.env.VITE_PROD_API_URL}` + data.data[0]['image']);
            }

            if (data.data[0]['bgimage'] != '' && data.data[0]['bgimage'] !== null) {

                bgsetimagesrc(`${import.meta.env.VITE_PROD_API_URL}` + data.data[0]['bgimage']);

            }


            setbiodata({ bio: data.data[0]['bio'] ?? null, displayname: data.data[0]['displayname'], username: data.data[0]['username'], isloggesuser: data.data[0]['isloggeduser'], isfollow: data.data[0]['follow'], id: data.data[0]['id'],roomid:data.data[0]['roomid'],conversation:data.data[0]['conversation'] });

            setisfollowed(data.data[0]['follow']);

            setPosts(prev => {
                setLoading(false);
                return data.data[0]['postsResult'];

            });
			
			setpersonaldata(data.data[0]['followersresult']);
			
			setfollowingdata(data.data[0]['followingresult']);


        }).catch(err => console.log(err));



        /*  fetch(`${import.meta.env.VITE_PROD_API_URL}/api/user/allposts`, { credentials: 'include' }).then(res => res.json()).then(data => {
  
              //	console.log(data);
              // console.log(data);
              // console.log(JSON.parse(da
              // ta.imagestore));
              setPosts(prev => {
                  setLoading(false);
                  return data;
  
              });
  
          }).catch(err => console.log(err));
  
  */

    }, [string])

    const handleCollapse = () => {

        if (!iscollapsed) {
            biotext.current.style.setProperty("--mask-height", biotext.current.scrollHeight);
        }
        else {

            biotext.current.style.setProperty("--mask-height", "40px");

        }
        setiscollapsed(prev => !prev);

        /*

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. 👻👻👻👻😘😘😜😜😜
        */


    }
	
	
	
	const handlemessage=async(id)=>{
		       // if (!biodata.id || biodata.id == '') return;
				
				
				//console.log(id)
				
				//return;
				
				
				try{
		const res=await CreateRoom(id);
		//console.log(res);
		if(res.status){
			
		setbiodata(prev=>{
			
			return {...prev,conversation:res.data.conversation};
			
		})
		
			//navigate(`/chat/${btoa(id)}`,{replace:true})
			
			
		}
		
		
		
		
				}
				catch(err){
					
					
					console.log(err);
				}
		
		
		
		
	}
	
	
	



    const handlefollow = (isfollow) => {


        if (!biodata.id || biodata.id == '') return;
        const url = (isfollow === null || isfollow === 'No' || isfollow === 'initial') ? `${import.meta.env.VITE_PROD_API_URL}/api/chat/friends/follow/${biodata.id}/save` : `${import.meta.env.VITE_PROD_API_URL}/api/chat/friends/unfollow//${biodata.id}/save`;

        // console.log(url);



        fetch(url, { method: "POST", credentials: "include" }).then(resp => resp.json()).then(data => {


           // console.log(data);

            if (data.status) {

                setisfollowed(data.data[0]['isfollow']);
				setpersonaldata(data.data[0]['followersresult']);
				
					setfollowingdata(data.data[0]['followingresult']);

            }






        }).catch(err => console.log(err));


    }
    return (
        <>      {!loading && <div className="feed"  >

            <div className="feedProfile-container">
                <div style={{ width: "100%", height: "290px", position: "relative" }}>
                    <div className={'feedProfile-inner'}>

                        {(bgimagesrc) ? <img src={bgimagesrc} loading={'lazy'} /> : ''}
                    </div>

                    <div className="profile-avatar-container" style={{
                        position: "absolute",
                        height: "120px",
                        width: "120px",
                        bottom: 0,
                        left: "1%",
                        transform: "translate3d(1%,0%,0%)",
                        borderRadius: "50%",
                        overflow: "hidden",
                        backgroundColor: "#090909",
                        border: "none",
                        padding: 0,
                        margin: 0,
                    }} >

                        {
                            (imagesrc) ? <img src={imagesrc} style={{ height: "100%", width: "100%", borderRadius: "50%" }} loading={'lazy'} /> : <div className="profile-avatar-ring " >{biodata['username'][0].toUpperCase() + biodata['username'][1].toUpperCase()}</div>


                        }

                    </div>

                </div>






                <div className={'feedprofileText'} >{biodata.displayname}</div>
                <div className={'feedprofileText'} style={{ padding: "0px 15px 10px 16px", fontSize: "14px", color: "#8a96a3", fontWeight: "normal" }} >@{biodata.username}</div>
                <div className={`feedprofileText bio ${(showmorebutton && !iscollapsed) ? 'mask' : ''}`} style={{ paddingBottom: "5px" }} ref={biotext} >
                    {biodata.bio}

                </div>

                {showmorebutton && (<div className={'feedprofileText'} style={{ padding: "0px 15px 10px 15px", width: "100%", position: "relative", color: "#0091ea", background: "#0f0f0f", fontSize: "14px", textDecoration: "underline" }}>

                    {<span style={{ cursor: 'pointer', userSelect: "none" }} onClick={handleCollapse} >{(!iscollapsed) ? 'More Info' : 'Collapse Info'}</span>}

                </div>)}

                {!biodata.isloggesuser && (<div className={'additionalbox'}>
                    <button type="button" onClick={() => handlefollow(isfollowed)}>{(isfollowed === null || isfollowed === 'No' || isfollowed === 'initial') ? 'Follow' : 'Following'}</button>
                    <button type="button" onClick={()=>handlemessage(biodata?.id ?? null)} >{(biodata.conversation==='initial') ? 'Message' : (biodata.conversation==='pending') ? 'Request Sent' :  'Message' }</button>

                </div>)}



            </div>




            {(posts.length !== 0) ?
                posts.map((post) => (
                    <PostCard
                        key={post.id}
                        post={post}
                        creator={{ avatar: post.avatar, name: post.name, username: post.username, imagestore: post.imagestore }}
                        isSubscribed={subscribedIds.includes(post.creatorId)}
                        onSubscribe={() => onSubscribe(post.creatorId)}
                    />
                ))
                : <div className="feed-empty">
                    <div className="feed-empty-icon">📭</div>
                    <h3>No posts yet</h3>
                    <p>Subscribe to creators on the right to see their posts here.</p>
                </div>}

        </div>}

        </>

    );
}