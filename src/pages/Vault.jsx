import SanctuaryCanvas from "../components/vault/SanctuaryCanvas.jsx"
import VaultActionButtons from "../components/vault/VaultActionButtons.jsx"
import {useState} from "react"
import '../components/vault/Vault.css'
import TopNav from "../components/calm/TopNav.jsx";
import SomaticTags from "../components/vault/SomaticTags.jsx";
import VaultTitle from "../components/vault/VaultTitle.jsx";
import AutoDecayProtocol from "../components/vault/AutodecayProtocal.jsx";

function Vault() {
    const [text, setText] = useState('')
    const[decayDays, setDecayDays]= useState(3);
    const [selectedTag, setSelectedTag] = useState('');
    const handleSeal = async () => {
        if (!text.trim()) {
            alert("Please write your feelings first!");
            return;
        }
        if (!selectedTag) {
            alert(" Please select a feeling category !");
            return;
        }
        try{
            const token= localStorage.getItem("token");
            if (!token){
            alert ("Please log in first!");
            return ;  }
        const response = await fetch("http://localhost:5000/api/vault",{
        method:"POST",
headers:
    {"Content-Type": "application/json",
    Authorization: `Bearer ${token}`
}, body: JSON.stringify({
                text: text,
                category: selectedTag,
                decayDays: decayDays
            })
        });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to save feeling!");
                return;
            }

            alert(`${selectedTag} feeling saved successfully!`);

            setText("");

        } catch (error) {
            console.error("Error saving feeling:", error);
            alert("Unable to connect to the backend server!");
        }
    };
        return (
        <div className="page_size">
            <TopNav/>
            <VaultTitle/>
            <SomaticTags
                selectedTag={selectedTag}
                setSelectedTag={setSelectedTag}
            />
            <br/>
            <SanctuaryCanvas text={text} setText={setText} />
            <AutoDecayProtocol
            decayDays={decayDays}
            setDecayDays={setDecayDays}
            />
            <VaultActionButtons
            onSeal={handleSeal}
            />
        </div>
    );
}

export default Vault;