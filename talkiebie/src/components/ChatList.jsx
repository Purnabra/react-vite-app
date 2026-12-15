import React, { useState, useEffect, useRef } from 'react';
import { TbBackground } from 'react-icons/tb';

import { useNavigate } from 'react-router-dom';
import EmptyState from "./EmptyState";

const ChatList = ({ selectedUserId, isChatOpen, users, setUsers }) => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [loading, setLoading] = useState(true);

    const [isSearchText, setIsSearchText] = useState(false);

    const [tempusers, settempusers] = useState([]);


    const elem = useRef(null);

    const [searchinput, setsearchInput] = useState('');
    const [magnifyglasscolor, setmagnifyglasscolor] = useState('rgb(199, 212, 239)');
    const [arrowcolor, setarrowcolor] = useState('rgb(199, 212, 239)');

    const [crosscolor, setcrosscolor] = useState('#0091ea');
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const search = e.target.value.trim();
        setsearchInput(search);


        //console.log(users);
        if (search != '') {
            settempusers(users.filter((item) => item.username.indexOf(search) >= 0));
        }
        else {
            settempusers(users);
        }

    }

    const filters = [
        { key: 'All', label: 'All' },
        /* { key: 'Priority', label: 'Priority', count: 10 },
         { key: 'Pinned', label: 'Pinned', count: 1 },*/
        { key: 'Unread', label: 'Unread', count: 134 },
    ];
    // console.log('hello chat');

    // console.log(users);

    useEffect(() => {


        if (users.length < 1){
			  setLoading(false);
			return;
			
		} 
//console.log(users);
        setLoading(false);
        settempusers(users);

    }, [users])


    if (loading) {


        return (

            <><div>loading</div></>


        )




    }

    /*rgb(199, 212, 239);*/
    /*color: rgb(199, 212, 239);*/
    /*onClick={() => navigate('/setting/profile', { replace: true })}*/

    return (
        <>
            {!loading && (<div className="chat-list">
                {/* Header */}
                <div className="chat-list-header">
                    {(!isSearchText) ? (<svg xmlns="http://www.w3.org/2000/svg" height="25" width="25" viewBox="0 0 512 512" fill={arrowcolor} onMouseOver={(e) => {

                        setarrowcolor("#0091ea");


                    }} onMouseOut={(e) => {
                        setarrowcolor("rgb(199, 212, 239)");


                    }} onClick={()=>navigate('/',{replace:true})}><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 105.4-105.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z" /></svg>) : (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" style={{ height: "25px", width: "25px" }} fill={crosscolor} onClick={(e) => {

                        setIsSearchText(false); setsearchInput(''); setmagnifyglasscolor("rgb(199, 212, 239)")

                    }}><path d="M504.6 148.5C515.9 134.9 514.1 114.7 500.5 103.4C486.9 92.1 466.7 93.9 455.4 107.5L320 270L184.6 107.5C173.3 93.9 153.1 92.1 139.5 103.4C125.9 114.7 124.1 134.9 135.4 148.5L278.3 320L135.4 491.5C124.1 505.1 125.9 525.3 139.5 536.6C153.1 547.9 173.3 546.1 184.6 532.5L320 370L455.4 532.5C466.7 546.1 486.9 547.9 500.5 536.6C514.1 525.3 515.9 505.1 504.6 491.5L361.7 320L504.6 148.5z" /></svg>)}
                    {(!isSearchText) ? <h2>MESSAGES</h2> : <input type="text" name="search" id="search" placeholder={'Search'} className="searchinput" maxLength="30" ref={elem} value={searchinput} onChange={handleInputChange} />}
                    <div className="chat-list-header-actions">


                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" style={{ height: "25px", width: "25px" }} fill={magnifyglasscolor} onMouseOver={(e) => {
                            (isSearchText) ? setmagnifyglasscolor("rgb(93, 98, 106)") : setmagnifyglasscolor("#0091ea");


                        }} onMouseOut={(e) => {

                            (isSearchText) ? setmagnifyglasscolor("rgb(93, 98, 106)") : setmagnifyglasscolor("rgb(199, 212, 239)");

                        }} onClick={(e) => {
                            setmagnifyglasscolor("rgb(93, 98, 106)"); setIsSearchText(true), setTimeout(() => {

                                elem.current.focus();

                            }, 0)
                        }}><path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" /></svg>





                    </div>
                </div>

                {/* Sub header */}
                <div className="chat-list-subheader">
                    {/*<span>NEWEST FIRST</span>
                <button className="chat-list-header-btn" aria-label="Filter">
                    ⇅
                </button>*/}
                </div>

                {/* Filter pills */}
                <div className="chat-list-filters" style={{ height: "60px" }} >


                    {filters.map((f) => (

                        <button
                            key={f.key}
                            className={`chat-filter-pill ${activeFilter === f.key ? 'active' : ''
                                }`}
                            onClick={() => setActiveFilter(f.key)} style={{ position: "relative" }}
                        >
                            {f.count != null && (<div style={{ position: "absolute", right: 0, top: "-11px", background: "#0c7ee2", zIndex: "1", height: "15px", width: "24px", fontSize: "10px", borderRadius: "5px", display: "flex", alignItems: "flex-end", justifyContent: "center", fontWeight: "bold" }} align="center">
                                {f.count}
                            </div>)}

                            <span>{f.label}</span>
                            {/*f.count != null && (
                            <span className="chat-filter-count">{f.count}</span>
                        )*/}
                        </button>
                    ))}
                    {/* <button className="chat-filter-pencil" aria-label="Edit">
                    ✎
                </button>*/}
                </div>

                {/* Conversation list */}
                <div className="chat-list-items">
                    {(tempusers.length>0) ? (tempusers.map((user) => (

                     

                            <button
                                key={user.id}
                                className={`chat-list-row ${selectedUserId === user.id ? 'active' : ''
                                    }`}
                                onClick={() => {
                                    //  console.log(isChatOpen);
                                    if (isChatOpen) {
                                        navigate(`/chat/${btoa(user.id)}/${user.subid}`, { replace: true });
                                    }
                                    else {
                                        navigate(`/chat/${btoa(user.id)}/${user.subid}`, { replace: true });
                                        // onSelectUser(user);
                                    }
                                }}
                            >
                                <div className="chat-list-row-avatar-wrap">
                                    {(user.image) ? (<img
                                        src={`${import.meta.env.VITE_PROD_API_URL}` + user.image}
                                        alt={user.username}
                                        className="chat-list-row-avatar"
                                    />) : (
                                        <div className="chat-list-row-avatar" style={{ background: "rgb(9, 44, 70)" }}> {user.username[0].toUpperCase() + user.username[1].toUpperCase()}</div>

                                    )}

                                    {user.online && <span className="chat-list-row-online" />}
                                </div>

                                <div className="chat-list-row-body">
                                    <div className="chat-list-row-top">
                                        <span className="chat-list-row-name">

                                            {/*user.verified && (
                                                <span className="chat-list-row-verified">
                                                    {' '}✓
                                                </span>
                                            )*/}
                                            <div className="chat-list-row-username"  >
                                                {user.displayname}
                                            </div>


                                            <div className="chat-list-row-username" style={{ fontWeight: "normal", color: "rgb(121, 112, 112)",}}  >
                                                @{user.username}
                                            </div>
                                        </span>
                                        <span className="chat-list-row-time">10:21 pm</span>
                                    </div>
                                    <div className="chat-list-row-bottom">
                                        <span className="chat-list-row-preview">
                                            <span className="chat-list-row-media-icon">▣</span>{' '}
                                            {user.bio}
                                        </span>
                                        <span className="chat-list-row-unread" />
                                    </div>
                                </div>
                            </button>
                        

                    ))) : <EmptyState/>}
                </div>
            </div>)}
        </>
    );
};

export default ChatList;