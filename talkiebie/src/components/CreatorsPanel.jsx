import '../assets/css/CreatorsPanel.css';

import { useRef, useState, useEffect } from "react";


export default function CreatorsPanel({ creators, subscribedIds, onSubscribe }) {
    const suggestions = creators.filter((c) => !subscribedIds.includes(c.id));
    const overlayRef = useRef(null);
    const startX = useRef(0);

    const noCarousel = useRef(0);

    const finalSlide = useRef(0);
    const carousel = useRef(false);
	const carouselWidth=useRef(0);

    const totalwidth = useRef(null);


    const left = useRef(0);
    const resultantRef = useRef(0);



    const rightScroll = (l, width) => {
        //console.log('rightscroll');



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



        resultantRef.current = (percent >= 15) ? upComingSlide * prev : finalSlide.current * prev;
    }

    const handledown = (e, tag) => {
        e.preventDefault();
        let leftX;
        let info = overlayRef.current.getBoundingClientRect();


        if (tag == 'mobile') {
            leftX = e.touches[0].clientX - info.left;
        }
        else {
            leftX = e.clientX - info.left;
        }
        // console.log(leftX);

        startX.current = leftX;



        carousel.current = true
        // console.log(startX.current);

    }
    const handlemove = (e, tag) => {
        e.preventDefault();



        if (!carousel.current) { return; }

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
        e.preventDefault();
        finalSlide.current = resultantRef.current / totalwidth.current;
        left.current = resultantRef.current;
        overlayRef.current.style.transform = `translateX(-${resultantRef.current}px)`;
        carousel.current = false;
    }

    useEffect(() => {
        noCarousel.current = document.getElementsByClassName('carousel-container-1-inner').length;
        totalwidth.current =Math.floor(carouselWidth.current.getBoundingClientRect().width); //parseInt(overlayRef.current.parentElement.getAttribute('data-transform'));
		
		console.log(carouselWidth.current.getBoundingClientRect());

        document.addEventListener('mouseup', handleup);
        document.addEventListener('mouseleave', handleup);
		
		
		return()=>{
			
			document.removeEventListener('mouseup', handleup);
				document.removeEventListener('mouseleave', handleup);
		}
    }, [])
    return (
        <div className="creators-panel" style={{ gap: 0 }}>

            <div className="carousel-container-1" ref={carouselWidth}>
                {/* Track — moves left/right */}


                <div className="carousel-container-1-overlay" ref={overlayRef} onMouseDown={(e) => handledown(e, 'desktop')} onMouseMove={(e) => handlemove(e, 'desktop')} onTouchMove={(e) => handlemove(e, 'mobile')} style={{ transform: "translateX(0px)" }} >
                    <div className="carousel-container-1-inner">


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=5" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />


                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>

                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>


                        </div>


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=5" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />

                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>
                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>


                        </div>


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=5" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />

                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>
                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>

                        </div>






                    </div>


                    <div className="carousel-container-1-inner">


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=9" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />

                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>



                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>


                        </div>


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=9" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />

                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>



                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>


                        </div>


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=9" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />


                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>

                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>

                        </div>






                    </div>

                    <div className="carousel-container-1-inner">


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=9" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />

                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>



                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>


                        </div>


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=9" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />

                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>



                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>


                        </div>


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=9" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />


                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>

                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>

                        </div>






                    </div>

                    <div className="carousel-container-1-inner">


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=9" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />

                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>



                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>


                        </div>


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=9" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />

                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>



                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>


                        </div>


                        <div className="carousel-container-1-inner-image" >

                            <img src="https://i.pravatar.cc/150?img=9" style={{ borderRadius: "10px", width: "100%", height: "100%" }} />


                            <div className='carousel-circle '>
                                <img src={`https://i.pravatar.cc/150?img=9`} style={{ height: "100%", width: "100%" }} />
                            </div>

                            <div className='glass-overlay' style={{ borderRadius: "0px 0px 10px 10px" }}></div>

                        </div>






                    </div>
                </div>

                {/* Overlay — always on top, covering container */}
                <div style={{
                    position: "absolute",
                    inset: 0,                     // ✅ top/right/bottom/left = 0
                    /* border: "1px solid #282828",*/
                    pointerEvents: "none",        // so it doesn't block clicks
                    zIndex: 1
                }} />
            </div>

            <div style={{ color: "white", margin: "0 auto" }}> </div>

        </div>
    );
}



