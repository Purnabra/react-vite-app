import React, { useContext, useEffect, useState } from 'react'
import AppContext from '../context/AppContext';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import PostFeed from './PostFeed';
import CreatorsPanel from './CreatorsPanel';
import { creators } from '../data/creators';


const Home = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);
  // const [loading, setLoading] = useState(true);
    // const 

    const { activeTab, setActiveTab, sidebarOpen, setSidebarOpen, subscribedIds, feedRef, toggleSubscribe, feedPosts, stickyHeaderWidth, setstickyHeaderWidth,checkManualRedirect,setCheckManualRedirect,asideRef } = useContext(AppContext);



const resize=()=>{
	
	if(window.innerWidth>1180){setSidebarOpen(true); return}else{setSidebarOpen(false);};
		
}


useEffect(()=>{


		//if(window.innerWidth>1180){asideRef.current.style.setProperty("--sidebartranslate","0%"); return};
	
	if(sidebarOpen){asideRef.current.style.setProperty("--sidebartranslate","0%");}else{asideRef.current.style.setProperty("--sidebartranslate","-100%");}
	
	
},[sidebarOpen])

useEffect(()=>{
	

	     window.addEventListener('resize', resize)


       resize();
		
		return ()=>{
			
	  window.removeEventListener('resize', resize)	
			
		}
	
},[])


    return (
        <>
		
		
		{( <div className="app" >
                {/*<Navbar
                    onMenuClick={() =>{
						setCheckManualRedirect(true);
						setSidebarOpen(!sidebarOpen)
						
					} }
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />
                <div style={{ height: "64px", width: "100%" }}></div>*/}
                <div className="app-body">
                    {<Sidebar
                        open={sidebarOpen}

                        onClose={() => setSidebarOpen(false)}

                        activeTab={activeTab}

                        setActiveTab={setActiveTab}

                        subscribedCreators={creators.filter((c) => subscribedIds.includes(c.id))}

                        sidebarOpen={sidebarOpen}

                        setIsOpen={setIsChatOpen}
                    />}

                    <main className="app-main" >

                        {/* MIDDLE: Posts Feed */}

                        {< div className="feed-column-home" ref={feedRef} >


                            {<div className="stickyTop" style={{ width: "100%", background: " #0f0f0f", borderBottom: "1px solid #282828", fontSize: "18px", fontWeight: "600", color: "#c7d4ef", height: "60px", minHeight: "60px" }}>
							
							<div style={{position:"absolute",top:"20px",left:0}}>
							     <button
                className="navbar-menu-btn"
                aria-label="Menu"
                id="sidebarBtn"
                onClick={() =>{
					
					//console.log(asideRef.current);
					
					//asideRef.current.style.setProperty("--sidebartranslate",)
						
						setSidebarOpen(prev=>!prev )
						
					}}
            >
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
			</div>
							
							HOME</div>}

                            {<PostFeed

                                creators={creators}
                                subscribedIds={subscribedIds}
                                onSubscribe={toggleSubscribe}

                            />}
                        </div>}


                        {/* RIGHT: Creators Panel */}
                        {<aside className="creators-column" style={{ borderRight: "1px solid #282828", background: "#0f0f0f", height: "100%", width: "100%", }}>
                            <CreatorsPanel
                                creators={creators}

                                subscribedIds={subscribedIds}

                                onSubscribe={toggleSubscribe}
                            />
                        </aside>}

                        {/*<div style={{ width: "40px", background: "#0f0f0f" }}></div>*/}
                    </main>
                </div >
            </div >)}

        </>
    )
}

export default Home