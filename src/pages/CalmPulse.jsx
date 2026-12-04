import {useState} from "react";
import TopNav from "../components/calm/TopNav.jsx";
import ModeBanner from "../components/calm/ModeBanner.jsx";
import Breathwidget from "../components/calm/Breathwidget.jsx";
import MatricsDashboard from "../components/calm/MatricsDashboard.jsx";
import AudioPlayer from "../components/calm/AudioPlayer.jsx";
import InfoCard from "../components/calm/InfoCard.jsx";
import "../components/calm/CalmPulse.css"

function CalmPulse() {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <div className="page_size">
           <TopNav/>
            <ModeBanner/>
            <Breathwidget isPlaying={isPlaying}/>
            <MatricsDashboard/>
            <AudioPlayer isPlaying={isPlaying} setIsPlaying={setIsPlaying}/>
            <InfoCard/>

        </div>
    );
}

export default CalmPulse;