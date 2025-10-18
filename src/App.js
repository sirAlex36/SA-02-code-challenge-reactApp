import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import BotCollection from "./Components/BotCollection";
import MyBotArmy from "./Components/MyBotArmy";
import { useState } from "react";
import { useEffect } from "react";


function App() {
  const [bots, setBots] = useState([]);
  const [army, setArmy] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/bots")
      .then(res => res.json())
      .then(data => setBots(data))
      .catch(err => console.error(err));
  }, []);

  function handleAddBot(bot) {
    if (!army.some(b => b.id === bot.id)) {
      setArmy([...army, bot]);
    }
  };

  function handleReleaseBot(bot) {
    setArmy(army.filter(b => b.id !== bot.id));
  };

  function handleDeleteBot(bot) {
    fetch(`http://localhost:3001/bots/${bot.id}`, {
      method: "DELETE",
    })
      .then(() => {
        setBots(bots.filter(b => b.id !== bot.id));
        setArmy(army.filter(b => b.id !== bot.id));
      });
  };

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4 text-primary fw-bold">🤖 Your Bot Army</h1>

      <MyBotArmy
        army={army}
        onRelease={handleReleaseBot}
        onDelete={handleDeleteBot}
      />

      <h2 className="text-center mt-5 mb-4 text-success fw-semibold">Bot Collection</h2>

      <BotCollection
        bots={bots}
        onAdd={handleAddBot}
        onDelete={handleDeleteBot}
      />
    </div>
  );
}

export default App;
