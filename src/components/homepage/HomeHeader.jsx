import {FiUser} from "react-icons/fi";
import {FaFireFlameCurved} from "react-icons/fa6";
import { useState, useEffect } from "react";
    const formatTime =(expiryTime, currentTime) => {
    const totalSeconds = Math.max(
        0,
        Math.floor((expiryTime - currentTime) / 1000)
    );

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
};

function HomeHeader({user}) {

    const [feelings, setFeelings] = useState([]);
    const [currentTime, setCurrentTime] = useState(0);

    useEffect(() => {
        let timer;
        timer = setInterval(() => {
            setCurrentTime(Date.now());
        }, 1000);

        const fetchFeelings = async () => {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    setFeelings([]);
                    return;
                }

                const response = await fetch("http://localhost:5000/api/vault", {
                    headers: {
                        method: "GET",
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    console.error("Failed to retrieve feelings", response.status);
                    setFeelings([]);
                    return;
                }

                const data = await response.json();
                setFeelings(
                    data.map((feeling) => ({
                        ...feeling,
                        expiryTime: new Date(feeling.endDate).getTime()
                    }))
                );

            } catch (error) {
                console.error("Error retrieving feelings:", error);
                setFeelings([]);
            }
        };

        fetchFeelings().catch((error) => {
            console.error("Error fetching feelings", error);
        });

        const refreshTimer = setInterval(fetchFeelings, 10000);

        timer = setInterval(() => {
            setCurrentTime(Date.now());
        }, 1000);

        return () => {
            clearInterval(refreshTimer);
            clearInterval(timer);
        };

    }, []);

    const activeFeelings = feelings.filter(
        (feeling) => feeling.expiryTime > currentTime
    );

    const hasActiveFeelings = activeFeelings.length > 0;

    const storedRaw = localStorage.getItem("user") || sessionStorage.getItem("user");
    let storedUser = null;

    if (storedRaw) {
        try {
            storedUser = JSON.parse(storedRaw);
        } catch {
            storedUser = null;
        }
    }

    const activeUser = user || storedUser;
    const displayName = activeUser?.name || "Member";

    return (
        <div className="home_header">
            <div className="profile-avatar-large">
                <FiUser/>
                {/*<h2> 3M Sanctuary </h2>
                <p className="first_paragraph"> Mind state: Releasing tension</p>*/}
            </div>
            <div className="streak_badge">
                <FaFireFlameCurved />

                {hasActiveFeelings ? (
                    activeFeelings.map((feeling) => (
                        <div key={feeling._id}>
                            <span>{feeling.category}</span>
                            <span>{formatTime(feeling.expiryTime,currentTime)}</span>
                        </div>
                    ))
                ) : (
                    "No Active Feelings"
                )}
            </div>

            <h1>Good Morning, <span> {displayName}. </span></h1>
            <p className="home_description"> Your mind deserves unhurried release. Take a deep breath</p>
        </div>

    );
}
export default HomeHeader;