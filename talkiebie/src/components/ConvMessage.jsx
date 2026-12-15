import React from 'react'
import AudioControl from "./AudioControl";
import AllConnection from '../context/AllConnection';
const ConvMessage = ({ html }) => {
    const { scrollEl } = React.useContext(AllConnection);
    const formatter = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit' });
    //  console.log(html);
    // console.log(scrollEl.current)

    React.useEffect(() => {
        setTimeout(() => {
            scrollEl.current.scrollTop = scrollEl.current.scrollHeight;
        }, 0);



    }, [html])

    return (
        <div className="convemessages" style={{ background: "rgba(222, 223, 232, 0.06)", scrollbarWidth: "none" }} id="scrollEl" ref={scrollEl} >
            <div className="dateofm middle">
                <p>2022/11/03</p>
            </div>
          


            {html.map((item, index) => {
                if (item.type === 'sender') {



                    return <div key={index} className="senderContainer arrowm">
                        <div className="sender mepop">

                            {(item.mode == 'audio') ? <AudioControl mode={"sender"} status={item.status} audioFileName={`${import.meta.env.VITE_PROD_API_URL}/audio/${item.message}-final.webm`} /> : <div className="thereply">
                                <p>{item.message}</p>
                                <div className="time">
                                    <p>{formatter.format(new Date(item.time))}</p>
                                </div>

                                <div className="react rightr">
                                    <img src="/img/icons8-happy-96.png" alt="" />
                                </div>




                            </div>}

                        </div>

                    </div>
                }
                else if (item.type === 'receiver') {

                    return <div key={index} className="receiverContainer arrowm">
                        <div className="reciver mepop">


                            {(item.mode == 'audio') ? <AudioControl mode={"receiver"} status={item.status} audioFileName={`${import.meta.env.VITE_PROD_API_URL}/audio/${item.message}-final.webm`} /> : <div className="thereply">
                                <p>{item.message}</p>
                                <div className="time">
                                    <p>{formatter.format(new Date(item.time))}</p>
                                </div>
                                {/*<div className="emoji">
                                    <img src="/img/1000522-new-thinking-emoji-free-icon-hq.png" alt="" />
                                </div>*/}

                                <div className="react leftr">
                                    <img src="/img/icons8-happy-96.png" alt="" />
                                </div>
                            </div>}
                        </div>
                    </div>

                }


            })}

        </div>
    )
}

export default ConvMessage