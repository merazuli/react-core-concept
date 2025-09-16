import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);
    const [Fours, setFours] = useState(0);

    const handleSingle = () => {
        const updateRuns = runs + 1;
        setRuns(updateRuns)

    }
    function handleFour() {
        const updateRuns = runs + 4;
        const updateFours = Fours + 1;
        setFours(updateFours)
        setRuns(updateRuns)
    }
    function handleSix() {
        const updateRuns = runs + 6;
        const updateSixes = sixes + 1;
        setSixes(updateSixes)
        setRuns(updateRuns)
    }
    return (
        <div>
            <h3>Player:Ashik</h3>
            <p><small>Six:{sixes}</small></p>
            <p><small>Four:{Fours}</small></p>
            {
                runs > 50 && <p>Your Runs:{runs}</p>
            }
            <h1>Runs:{runs}</h1>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}