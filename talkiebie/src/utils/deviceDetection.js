import UAParser from '@51degrees/ua-parser-js';

const RESOURCE_KEY = 'AQRq24Qg0-fedkU230g';

const malinformeddata=async ()=>{
	

	
	//console.log(document.readyState);
	
	//console.log('hello loading');
	/*
	function touchsvg(){
	//console.log(e);
	   const svg = event.target.closest('svg');

    if (svg) {
	console.log(event);
        //svg.style.color = 'red';
        //svg.style.stroke = 'red';
        svg.style.fill = 'red';
    }
	
	
	
	}
	

 <script type='module' src='https://static.cloudflareinsights.com/beacon.min.js'
    data-cf-beacon='{"token": "a7f114539ae3484d955bc0a0f15c7954"}'></script>
	
	
		function outsvg(){

	   const svg = event.target.closest('svg');
	  // const path=event.target.closest('path');

    if (svg || path) {
        //svg.style.color = 'red';
        //svg.style.stroke = 'red';
        svg.style.fill = 'rgb(199, 212, 239)';
		   //  path.style.fill = 'rgb(199, 212, 239)';
    }
	
	
	
	}
	document.addEventListener('DOMContentLoaded',(e)=>{
	
document.addEventListener('mouseover',touchsvg,{passive:false});

document.addEventListener('mouseout',outsvg,{passive:false});
	
	})
	*/
return 0;
	
}
const getDeviceDetails = async () => {
    try {
        console.log('hello device');
        const result = await UAParser(RESOURCE_KEY);
        console.log(result);
        const device = result.device;

        return {
            manufacturer: device.hardwarevendor || device.vendor,
            model: device.hardwarename || device.hardwaremodel || device.model,
            deviceType: device.devicetype || device.type,
            os: device.platformname || device.os?.name,
            osVersion: device.platformversion || device.os?.version,
            browser: device.browsername || device.browser?.name,
            browserVersion: device.browserversion || device.browser?.version
        };

    } catch (error) {
        console.error('Device detection failed:', error);
        return null;
    }
};
export default getDeviceDetails;