import { useEffect,useState } from "react";
function DigitalTime(){
    const [time,setTime]=useState(new Date());
    
            useEffect(()=>{
                var interval=setInterval(()=>{
                    setTime(new Date())
                },1000)
                return ()=>clearInterval(interval)
            },[]);
            <h1>{time.toLocaleTimeString()}</h1>
            weekday: {time.toLocaleDateString('en-US', { weekday: 'long' })} <br />
            month: {time.toLocaleDateString('en-US', { month: 'long' })} <br />
            day: {time.toLocaleDateString('en-US', { day: 'numeric' })} <br />
            year: {time.toLocaleDateString('en-US', { year: 'numeric' })} <br />
            
        return (
        <div class="container" data-testid="digital-time" d-flex justify-content-center align-items-center>
            <div className="card  width: 18rem ">
                <div classNAme="card-header text-center">
                    TimeZone Update
                </div>
                <div className="card-body ">
                    <ul>
                        <li><h1>{time.toLocaleTimeString()}</h1></li>
                        <li>weekday: {time.toLocaleDateString('en-US', { weekday: 'long' })}</li>
                        <li>month: {time.toLocaleDateString('en-US', { month: 'long' })}</li>
                    </ul>

                </div>
            </div>



            
        </div>

                    
    );
}
export default DigitalTime;