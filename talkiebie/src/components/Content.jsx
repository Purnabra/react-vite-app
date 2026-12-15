import React,{useContext,useEffect,useState} from 'react'
import ConvMessage from "./ConvMessage";
import ConvHeader from "./ConvHeader";
import ConvFooter from "./ConvFooter";

import { useParams,useLocation } from "react-router-dom";
import AllConnection from '../context/AllConnection';
import AppContext from '../context/AppContext';
import Audio from "./Audio";
const Content = ({ loginId, chatId }) => {
    const params = useParams();
    const [connect, setConnect] = React.useState(null);
const [loading, setloading] = React.useState(true);


			const { users} = useContext(AppContext);
			const [paramid,setparamid]=useState(null);
		
			//const {id}=useParams();
			



    /*
        React.useEffect(() => {
            if (!chatId) {
                return;
            }
            setConnect(`chat_${loginId}_${chatId}`);
        }, [chatId, loginId])
    */

    const { html, setHtml, socket, scrollEl } = React.useContext(AllConnection);

    const socketReady = React.useRef(null);
    const [audio, setAudio] = React.useState(false);
    const [footer, setFooter] = React.useState("flex");
    const [ws, setWs] = React.useState(null);
    const [username,setusername]=useState([]);
    const [leftOptionsDisplay, setLeftOptionsDisplay] = React.useState("none");
	const location=useLocation();
	
	
	
	useEffect(()=>{	
		if(params.id===undefined)return;	
		setparamid(params.id);	
	})
		useEffect(()=>{
		        if (users.length < 1) return;	
				if(paramid===null) return;
				const  clickuser=users.filter(user=>user.id===parseInt(atob(paramid)));

				setusername(clickuser);
				setloading(false);
		
	},[paramid,users])

    // console.log(params);

    if (!params.id) {
        return (
            <div className="chat-room-empty" style={{ color: "#f0f1f6" }}>
                <h4>Select any Conversation or send a New Message</h4>
                <button className="chat-room-new-msg-btn">NEW MESSAGE</button>
            </div>
        )
    }
	//const id=params.id;
	
    return (
	
	<>
	{!loading &&(<div className="conversation" style={{ position: "relative",/* background: "black" */ }}>
            <div style={{ position: "absolute", top: "61px", right: "10px", zIndex: '9999', background: "#0f0f0f", width: "249px", borderRadius: '6px', color: "white", fontSize: "0.8rem", border: "1px solid #282828", display: leftOptionsDisplay }} >


                <div className={'rightbarpopup'} style={{  height: "50px", padding:"5px 15px 5px 15px"}} >

                     <div className="chat-list-row-avatar-wrap" style={{display:"flex",alignItems:"center", height:"100%", gap:"5px"}}>
                                    {( username[0].image) ? (<img
                                        src={`${import.meta.env.VITE_PROD_API_URL}` + username[0].image}
                                        alt={username[0].username}
                                        className="chat-list-row-avatar" style={{ width:"26px", height:"26px"}}
                                    />) : (
                                        <div className="chat-list-row-avatar" style={{  width:"26px", height:"26px", background: "rgb(9, 44, 70)" }}> {username[0].username.toUpperCase() + username[0].username.toUpperCase()}</div>

                                    )}
<span style={{fontSize:"15px"}}>@{username[0].username}</span>
                                    {/*user.online && <span className="chat-list-row-online" />*/}
                                </div>



                </div>

<div className={"hrbar"}>
		
				</div>


                <div className={'rightbarpopup'}>

                    Copy Link To Profile



                </div>


                <div className={'rightbarpopup'}>

                    Rename User



                </div>
				
				<div className={"hrbar"}>
		
				</div>


                <div  className={'rightbarpopup dangerpopup'} >

                    Block



                </div>

                <div className={'rightbarpopup dangerpopup'} >

                    Report



                </div>

            </div>

            <ConvHeader setLeftOptionsDisplay={setLeftOptionsDisplay} username={username} />
            { <ConvMessage html={html} />  }
            <ConvFooter html={html} setHtml={setHtml} footer={footer} setFooter={setFooter} setAudio={setAudio} loginId={loginId} chatId={chatId} />
            { audio && <Audio setFooter={setFooter} setAudio={setAudio} setHtml={setHtml} loginId={loginId} chatId={chatId} /> }
	</div>)}
	</>

    )
}
export default Content;