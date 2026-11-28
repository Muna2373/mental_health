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
    return (
        <div className="page_size">
            <TopNav/>
            <VaultTitle/>
            <SomaticTags/>
            <br/>
            <SanctuaryCanvas text={text} setText={setText} />
            <AutoDecayProtocol/>
            <VaultActionButtons />
        </div>
    );
}

export default Vault;