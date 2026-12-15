import { useState, useEffect, useRef } from 'react';
import '../assets/css/PostCard.css';
import {
    FaChevronLeft,
    FaChevronRight,

} from "react-icons/fa";

export default function PostCard({ post, creator, isSubscribed, onSubscribe }) {
    const [liked, setLiked] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [comment, setComment] = useState('');
    const [comments, setComments] = useState(post.comments || []);
    const imageall = useRef(null);
    const [loading, setLoading] = useState(true);

    const [bgImage, setBgImage] = useState(null);
    const [leftcolor, setLeftcolor] = useState("transparent");
    const [rightcolor, setRightcolor] = useState("#fff");
    const overlayRef = useRef(null);
    const startX = useRef(0);

    const noCarousel = useRef(0);

    const finalSlide = useRef(0);
    const carousel = useRef(false);

    const totalwidth = useRef(null);
    const sliderTranslate = useRef(null);

    const sliderRef = useRef(null);

    const left = useRef(0);
    const resultantRef = useRef(0);
    const addComment = (e) => {
        e.preventDefault();
        if (!comment.trim()) return;
        setComments([...comments, { id: Date.now(), user: 'You', text: comment }]);
        setComment('');
    };


    const transitionend = (e) => {

        //  console.log(finalSlide.current);
        // console.log(imageall.current.length - 1);
        /* document.documentElement.style.overflowY = 'visible';
  document.body.style.overflowY = 'visible';
  document.getElementById('root').style.overflowY = 'visible';*/
        (imageall.current.length - 1 == finalSlide.current) ? setRightcolor('transparent') : setRightcolor('#fff');
        (finalSlide.current <= 0) ? setLeftcolor('transparent') : setLeftcolor('#fff');

    }

    const transitionstart = (e) => {

        /*document.documentElement.style.overflowY = 'hidden';
    document.body.style.overflowY = 'hidden';
    document.getElementById('root').style.overflowY = 'hidden';*/


    }


    const rightScroll = (l, width) => {
        //  console.log('rightscroll');

if(l<25)return;
        resultantRef.current = left.current - l;
        if (resultantRef.current <= 0) {
            resultantRef.current = 0;
        }
		
		
        overlayRef.current.style.transform = `translateX(-${resultantRef.current}px)`;




        const prev = totalwidth.current;


        const prevSlide = (finalSlide.current - 1 < 0) ? 0 : finalSlide.current - 1;
        const difference = Math.abs(Math.ceil(resultantRef.current) - (finalSlide.current * prev));
        const percent = Math.floor(difference / prev * 100);
        const slide = prevSlide;
        // finalSlide.current = slide;
        resultantRef.current = (percent >= 20) ? slide * prev : finalSlide.current * prev;

    }

    const leftScroll = (l, width) => {
        // console.log('leftscroll');

if(l<25)return;

        resultantRef.current = left.current + l;
        if ((resultantRef.current >= (noCarousel.current - 1) * width)) {
            resultantRef.current = (noCarousel.current - 1) * width;
        }
        overlayRef.current.style.transform = `translateX(-${resultantRef.current}px)`;


        const prev = totalwidth.current;

        const upComingSlide = (finalSlide.current + 1 <= noCarousel.current - 1) ? finalSlide.current + 1 : noCarousel.current - 1;
        //console.log(upComingSlide);

        const difference = Math.abs(Math.ceil(resultantRef.current) - (finalSlide.current * prev));
        const percent = Math.floor(difference / prev * 100);

        //console.log(percent);

        resultantRef.current = (percent >= 20) ? upComingSlide * prev : finalSlide.current * prev;
    }




    const handledown = (e, tag) => {



        // Prevent default only for horizontal swipes
        if (tag === 'desktop') {
            e.preventDefault();
        }
        //e.style.pointerEvents = "none";
        //e.preventDefault();
        //document.body.style.overflowY="hidden";
        //console.log(document.body.style.overflowY)
        //   e.preventDefault();
        let leftX;
        let info = overlayRef.current.getBoundingClientRect();


        if (tag == 'mobile') {
            leftX = e.touches[0].clientX - info.left;
        }
        else {
            leftX = e.clientX - info.left;
        }

        startX.current = leftX;



        carousel.current = true
        // console.log(startX.current);

    }



    const touchmovehandler = (e) => {

        handlemove(e, 'mobile');

    }

    const movehandler = (e) => {

        handlemove(e, 'desktop');

    }
    const handlemove = (e, tag) => {
        // e.preventDefault();



        if (!carousel.current) { return; }

        /*document.documentElement.style.overflowY = 'hidden';
        document.body.style.overflowY = 'hidden';
        document.getElementById('root').style.overflowY = 'hidden';*/


        //  console.log(carousel.current);
        let leftX;
        let info = overlayRef.current.getBoundingClientRect();
        //console.log(info)
        let width = info.width;

        if (tag == 'mobile') {
            leftX = e.touches[0].clientX - info.left;
        }
        else {
            leftX = e.clientX - info.left;
        }
        //  console.log(leftX);

        // console.log(startX.current);
        let finalX = leftX;

        let resultant = finalX - startX.current;

        if (resultant > 0) { rightScroll(resultant, width); } else { leftScroll(Math.abs(resultant), width); }
        return;


    }



    const handleup = (e) => {

        // alert('hello world')
        // e.preventDefault();

        if (carousel.current) {

            finalSlide.current = resultantRef.current / totalwidth.current;
            sliderTranslate.current = finalSlide.current;
            left.current = resultantRef.current;

            //  console.log(finalSlide.current * 100);
            overlayRef.current.style.transform = `translateX(-${finalSlide.current * 100}%)`;


            //console.log(left.current)

        }
        // overlayRef.current.style.pointerEvents = "auto";
        /*document.documentElement.style.overflowY = 'visible';
        document.body.style.overflowY = 'visible';
        document.getElementById('root').style.overflowY = 'visible';*/
        //document.body.style.overflowY="auto";
        carousel.current = false;

    }
    useEffect(() => {
        fetch('https://talkiebie.nextgenwilliam.tech/img/bg-image.jpeg').then((resp) => resp.blob()).then((res) => {



            setBgImage(URL.createObjectURL(res))

        })



    }, [])

    useEffect(() => {
        // console.log(loading);

        if (loading) return;
        noCarousel.current = imageall.current.length;
        totalwidth.current = Math.ceil(overlayRef.current.getBoundingClientRect().width);


        const element = overlayRef.current;

        const touchStartHandler = (e) => {
            handledown(e, 'mobile');
        };


        const startHandler = (e) => {
            handledown(e, 'desktop');
        };



        overlayRef.current.addEventListener('touchstart', touchStartHandler, {
            passive: false
        });


        overlayRef.current.addEventListener('mousedown', startHandler, {
            passive: false
        });
        return () => {
            //console.log(overlayRef.current);
            element.removeEventListener('touchstart', touchStartHandler);
            element.removeEventListener('mousedown', startHandler);

        }

    }, [loading]);

    useEffect(() => {
        imageall.current = Array.isArray(creator.imagestore) ? creator.imagestore : JSON.parse(creator.imagestore);

        document.addEventListener('touchmove', touchmovehandler, { passive: false });
        document.addEventListener('mousemove', movehandler, { passive: false });

        document.addEventListener('mouseup', handleup);
        document.addEventListener('mouseleave', handleup);
        document.addEventListener('touchend', handleup);
        setLoading(false);

        return () => {



            document.removeEventListener('touchmove', touchmovehandler);
            document.removeEventListener('mousemove', movehandler);


            document.removeEventListener('touchend', handleup);
            document.removeEventListener('mouseup', handleup);
            document.removeEventListener('mouseleave', handleup);


        }

    }, [])




    const handleSlideControl = (tag) => {
        //console.log('hello down');
        //alert('hello diown')
        if (tag == 'left') {
            sliderTranslate.current = (sliderTranslate.current <= 0) ? 0 : sliderTranslate.current - 1;
        }
        else {
            sliderTranslate.current = (Math.abs(sliderTranslate.current) === imageall.current.length - 1) ? imageall.current.length - 1 : sliderTranslate.current + 1;
        }

        finalSlide.current = sliderTranslate.current;
        left.current = sliderTranslate.current * totalwidth.current;
        overlayRef.current.style.transform = `translateX(-${sliderTranslate.current * 100}%)`;
    }
    return (
        <>
            {!loading && <article className="post-card" >


                {/* Header */}
                <header className="post-header">
                    <div className="post-avatar-wrap">
                        <div className="post-avatar-ring">


                            {(creator.avatar) ? (<img src={`${import.meta.env.VITE_PROD_API_URL}${creator.avatar}`} alt={creator.name} className="post-avatar" />) : (<div >

                                {creator.username[0].toUpperCase() + creator.username[1]}

                            </div>)}

                        </div>
                        <div>
                            <div className="post-name-row">
                                <span className="post-name" style={{ color: "#c7d4ef", fontWeight: "bold" }}>{creator.name}</span>
                                {creator.verified && (
                                    <svg width="14" height="14" fill="#60a5fa" viewBox="0 0 24 24">
                                        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                )}
                            </div>
                            <span className="post-time" style={{ color: "rgb(88, 110, 156)" }}>@{creator.username} · {post.timeAgo}</span>
                        </div>
                    </div>

                    {/*!isSubscribed ? (
                        <button className="post-sub-btn" onClick={onSubscribe}>
                            Subscribe
                        </button>
                    ) : (
                        <button className="post-more-btn" aria-label="More">
                            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                                <circle cx="5" cy="12" r="2" />
                                <circle cx="12" cy="12" r="2" />
                                <circle cx="19" cy="12" r="2" />
                            </svg>
                        </button>
                    )*/}
                </header>

                {/* Content */}
                {post.text && <p className="post-text">{post.text}</p>}

                {/* Image / locked preview */}
                <div className="post-media">

                    <div style={{ position: "absolute", top: "50%", left: 0, width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: "1" }} ref={sliderRef}>

                        <FaChevronLeft style={{ color: leftcolor, fontWeight: "bold" }} onClick={(e) => handleSlideControl(`left`)} />
                        <FaChevronRight style={{ color: rightcolor, fontWeight: "bold" }} onClick={(e) => handleSlideControl(`right`)} />

                    </div>


                    <div style={{ display: "flex", transform: `translateX(0)`, transition: "transform 0.2s linear", height: "100%", width: "100%" }} ref={overlayRef} onTransitionStart={transitionstart} onTransitionEnd={transitionend} >
                        {imageall.current.map((item, index) => (
                            item.mimetype.startsWith("image/") ? (
                                <div style={{ flex: "0 0 100%", position: "relative", /*maxHeight: "400px", height: "400px"*/ }} key={index}>

                                    {<div style={{ width: "100%", height: "100%", position: "absolute" }}>

                                        {<img src={bgImage} style={{ width: "100%", height: "100%", filter: "blur(100px) opacity(90%)" }} loading={'lazy'} />}


                                    </div>}
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", width: "100%" }}>


                                        {<img
                                            src={`${import.meta.env.VITE_PROD_API_URL}/uploads/${item['filename']}`}
                                            alt="Post preview"
                                            className={`post-image ${!isSubscribed ? 'locked1' : ''}`} loading={'lazy'}

                                        />}

                                    </div>
                                </div>
                            ) : (
                                <div style={{ flex: "0 0 100%" }} key={index}>
                                    <video
                                        key={index}
                                        src={`${import.meta.env.VITE_PROD_API_URL}/uploads/${item['filename']}.${item['originalname'].split('.')[1]}`}
                                        controls
                                    />
                                </div>
                            )
                        ))}
                    </div>

                    {/*<img
                        src={`https://carried-overturn-joystick.ngrok-free.dev/uploads/${imageall.current[0]['filename']}.${imageall.current[0]['originalname'].split('.')[1]}`}
                        alt="Post"
                        className={`post-image ${!isSubscribed ? 'locked' : ''}`}
                    /> */}
                    {/*!isSubscribed && (
                        <div className="post-lock">
                            <div className="post-lock-inner">
                                <div className="post-lock-icon">🔒</div>
                                <p className="post-lock-text">Subscribe to see this post</p>
                                <button className="post-lock-btn" onClick={onSubscribe}>
                                    Subscribe for ${creator.price}/mo
                                </button>
                            </div>
                        </div>
                    )*/}
                </div>

                {/* Actions */}
                <div className="post-actions">
                    <button
                        className={`post-action ${liked ? 'liked' : ''}`}
                        onClick={() => setLiked(!liked)}
                    >
                        <svg width="22" height="22" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                        </svg>
                        <span>{post.likes + (liked ? 1 : 0)}</span>
                    </button>

                    <button className="post-action" onClick={() => setShowComments(!showComments)}>
                        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
                        </svg>
                        <span>{comments.length}</span>
                    </button>

                    <button className="post-action">
                        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
                        </svg>
                    </button>
                </div>

                {/* Comments */}
                {showComments && isSubscribed && (
                    <div className="post-comments">
                        {comments.map((c) => (
                            <div key={c.id} className="post-comment">
                                <strong>{c.user}</strong>
                                <span>{c.text}</span>
                            </div>
                        ))}
                        <form className="post-comment-form" onSubmit={addComment}>
                            <input
                                type="text"
                                placeholder="Add a comment..."
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                            />
                            <button type="submit" disabled={!comment.trim()}>
                                Post
                            </button>
                        </form>
                    </div>
                )}
            </article>}
        </>


    );
}