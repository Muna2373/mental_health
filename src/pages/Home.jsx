import HomeHeader from "../components/homepage/HomeHeader.jsx";
import BurnVault from "../components/homepage/BurnVault.jsx";
import MindfulPortals from "../components/homepage/MindfulPortals.jsx";
import "../components/homepage/Home.css";
import { useState, useEffect} from "react";

function Home() {
    const [feelings, setFeelings] = useState([]);
    const [currentTime, setCurrentTime] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(Date.now());
        }, 1000);
        return () => clearInterval(timer);
    },[]);
        const fetchFeelings = async () =>{
            try{
                const token = localStorage.getItem("token");
                if (!token) return;
            const response = await fetch("http://localhost:5000/api/vault",
            {
            headers:{
            Authorization: `Bearer ${token}`
                        }
                });
            if (!response.ok)
                return;
                const data = await response.json();

                setFeelings(data);
            } catch (error) {
                console.error("Error fetching feelings:", error);
            }
        };
    fetchFeelings().catch(error =>
        console.error("Error fetching feelings:", error)
    );

    const activeFeelings = feelings.filter(
        feeling => new Date(feeling.endDate).getTime() > currentTime
    );

    return (
        <div className="page_size">
            <HomeHeader/>
            <BurnVault feelings={activeFeelings}/>
            <MindfulPortals/>
        </div>
    );
}

export default Home;
