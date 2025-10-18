import React from "react";
import BotCard from "./BotCard";

function BotCollection({ bots, onAdd, onDelete }) {
  return (
    <div className="row g-4">
      {bots.map(bot => (
        <div className="col-md-3" key={bot.id}>
          <BotCard
            bot={bot}
            onClick={() => onAdd(bot)}
            onDelete={() => onDelete(bot)}
          />
        </div>
      ))}
    </div>
  );
}

export default BotCollection;
